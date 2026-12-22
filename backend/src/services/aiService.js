/**
 * Optional online teacher.
 *
 * The model is only allowed to do one small job: read the catalogue of lessons
 * that already exist and choose one, plus write two short sentences of
 * encouragement. It cannot add lessons, answer open questions, or talk about
 * anything else, and its output is checked against our own lesson table before
 * a child ever sees it.
 *
 * The teacher stays entirely scripted when OPENAI_API_KEY is missing, which is
 * the default. Nothing here runs for a child unless a parent has switched the
 * setting on.
 */
const env = require("../config/env");
const HttpError = require("../utils/httpError");

const TIMEOUT_MS = 9000;
const CACHE_TTL_MS = 10 * 60 * 1000;
const MAX_ENCOURAGEMENT = 220;
const cache = new Map();

function isConfigured() {
  return Boolean(env.openaiApiKey);
}

function buildCatalogue(lessons) {
  return lessons.map((lesson) => ({
    id: lesson.id,
    title: lesson.title,
    area: lesson.categoryName || lesson.category || ""
  }));
}

/**
 * Removes anything a child should not read: links, markdown, repeated spaces,
 * and questions (the teacher must never quiz the child outside the prepared
 * conversation).
 */
function sanitise(text) {
  if (typeof text !== "string") return "";

  const cleaned = text
    .replace(/https?:\/\/\S+/gi, "")
    .replace(/[*_`#>]/g, "")
    .replace(/\s+/g, " ")
    .trim();

  return cleaned.length > MAX_ENCOURAGEMENT ? cleaned.slice(0, MAX_ENCOURAGEMENT).trim() : cleaned;
}

/**
 * Turns the model's JSON into a suggestion we trust, or null. A model that
 * names a lesson we do not have, or asks the child a question, is ignored.
 */
function resolveSuggestion(raw, lessons) {
  if (!raw || typeof raw !== "object") return null;

  const lesson = lessons.find((entry) => Number(entry.id) === Number(raw.lessonId));
  if (!lesson) return null;

  const encouragement = sanitise(raw.encouragement);
  if (!encouragement || encouragement.includes("?")) return null;

  return {
    lessonId: lesson.id,
    slug: lesson.slug,
    title: lesson.title,
    area: lesson.categoryName || lesson.category || "",
    category: lesson.category || "",
    encouragement
  };
}

function buildMessages({ language, interest, catalogue }) {
  const languageName = language === "sw" ? "Kiswahili" : "English";

  return [
    {
      role: "system",
      content: [
        "You are a kind Kenyan primary-school teacher speaking to a child aged 4 to 7.",
        'Reply with JSON only: {"lessonId": number, "encouragement": string}.',
        "Rules you must always follow:",
        "1. lessonId must be copied exactly from the lesson list you are given.",
        "2. encouragement is one or two very short sentences, at most 20 words, in the requested language.",
        "3. Never ask the child a question. Never request a name, age, school, photo, phone or address.",
        "4. Never mention links, money, violence, medicine, strangers or anything outside school learning.",
        "5. No emojis, no markdown, no lists."
      ].join("\n")
    },
    {
      role: "user",
      content: [
        `Language: ${languageName}`,
        `What the child likes: ${interest || "not given"}`,
        `Lessons: ${JSON.stringify(catalogue)}`
      ].join("\n")
    }
  ];
}

async function requestSuggestion({ language, interest, catalogue }) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);

  try {
    const response = await fetch(`${env.openaiBaseUrl}/chat/completions`, {
      method: "POST",
      signal: controller.signal,
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${env.openaiApiKey}`
      },
      body: JSON.stringify({
        model: env.openaiModel,
        temperature: 0.4,
        max_tokens: 160,
        response_format: { type: "json_object" },
        messages: buildMessages({ language, interest, catalogue })
      })
    });

    if (!response.ok) {
      throw HttpError.serviceUnavailable(
        "The online teacher could not answer just now.",
        "AI_UPSTREAM"
      );
    }

    const payload = await response.json();
    const text = payload?.choices?.[0]?.message?.content;

    try {
      return JSON.parse(text);
    } catch {
      return null;
    }
  } catch (error) {
    if (error instanceof HttpError) throw error;
    throw HttpError.serviceUnavailable(
      "The online teacher could not answer just now.",
      "AI_UPSTREAM"
    );
  } finally {
    clearTimeout(timer);
  }
}

async function suggestLesson({ studentId, language, interest, lessons }) {
  if (!isConfigured()) {
    throw HttpError.serviceUnavailable(
      "The online teacher is not set up on this computer.",
      "AI_NOT_CONFIGURED"
    );
  }

  const cacheKey = `${studentId}:${language}`;
  const cached = cache.get(cacheKey);
  if (cached && Date.now() - cached.at < CACHE_TTL_MS) return cached.value;

  const catalogue = buildCatalogue(lessons);
  const raw = await requestSuggestion({ language, interest, catalogue });
  const suggestion = resolveSuggestion(raw, lessons);

  if (!suggestion) {
    throw HttpError.serviceUnavailable(
      "The online teacher gave an answer we could not use.",
      "AI_UNUSABLE"
    );
  }

  cache.set(cacheKey, { at: Date.now(), value: suggestion });
  return suggestion;
}

module.exports = {
  isConfigured,
  suggestLesson,
  buildCatalogue,
  buildMessages,
  sanitise,
  resolveSuggestion,
  clearCache: () => cache.clear()
};
