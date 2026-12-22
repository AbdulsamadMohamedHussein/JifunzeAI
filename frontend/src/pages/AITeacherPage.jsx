import { CheckCircle2, ChevronRight, Gauge, RotateCcw, ShieldCheck, Sparkles, Volume2 } from "lucide-react";
import { useEffect, useState } from "react";

import { api } from "../services/api";
import { TEACHER_TOPICS, isRight, lineIn, teacherScript } from "../modules/teacher";

/**
 * The teacher only ever says the prepared lines in `modules/teacher.js`, and
 * the child can only answer by tapping one of two buttons. There is no
 * microphone, no free text and no network call, so nothing unexpected can reach
 * a 4–7 year old.
 */
export default function AITeacherPage({
  onNavigate,
  onSpeak,
  language = "en",
  studentId,
  ai = {},
  t = () => ""
}) {
  const [topicId, setTopicId] = useState("");
  const [index, setIndex] = useState(0);
  const [feedback, setFeedback] = useState(null);
  const [correct, setCorrect] = useState(0);
  const [finished, setFinished] = useState(false);
  const [idea, setIdea] = useState(null);

  // Only when the parent switched it on AND this computer has a key. Any
  // failure simply leaves the scripted teacher in place, with no error shown to
  // the child.
  const teacherOnline = Boolean(ai.enabled && ai.configured);

  useEffect(() => {
    if (!teacherOnline || !studentId) return undefined;

    let cancelled = false;

    api.ai
      .suggest({ studentId, language })
      .then((value) => {
        if (cancelled) return;
        setIdea(value);
        onSpeak({ label: value.encouragement });
      })
      .catch(() => {
        if (!cancelled) setIdea(null);
      });

    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [teacherOnline, studentId, language]);

  const steps = topicId ? teacherScript(topicId) : [];
  const step = steps[index] || null;
  const topic = TEACHER_TOPICS.find((entry) => entry.id === topicId) || null;

  function startTopic(id) {
    setTopicId(id);
    setIndex(0);
    setFeedback(null);
    setCorrect(0);
    setFinished(false);
  }

  function leaveTopic() {
    setTopicId("");
    setFeedback(null);
    setFinished(false);
    setIndex(0);
    setCorrect(0);
  }

  const spoken = feedback
    ? feedback.text
    : step
      ? lineIn(step.ask, language)
      : "";

  // Speak each new question and each piece of feedback, exactly as the lesson
  // sentence step does.
  useEffect(() => {
    if (spoken) onSpeak({ label: spoken });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [spoken]);

  function choose(choiceIndex) {
    if (feedback) return;

    const right = isRight(step, choiceIndex);
    if (right) setCorrect((value) => value + 1);

    setFeedback({ ok: right, text: lineIn(right ? step.yes : step.no, language) });
  }

  function next() {
    setFeedback(null);

    if (index + 1 >= steps.length) {
      setFinished(true);
      return;
    }

    setIndex((value) => value + 1);
  }

  return (
    <section className="ai-page">
      <header className="teacher-head">
        <span className="teacher-avatar" aria-hidden="true">🤖</span>
        <div>
          <h1>{t("teacher.name")}</h1>
          <p>{t("teacher.intro")}</p>
        </div>
        {topic && (
          <button type="button" className="back-btn" onClick={leaveTopic}>
            <RotateCcw size={15} aria-hidden="true" /> {t("teacher.again")}
          </button>
        )}
      </header>

      {!topic && (
        <>
          {idea && (
            <article className="teacher-idea">
              <span className="sentence-eyebrow">
                {t("teacher.idea")}
                {idea.area ? ` · ${idea.area}` : ""}
              </span>
              <h2>{idea.title}</h2>
              <p>&ldquo;{idea.encouragement}&rdquo;</p>

              <div className="teacher-idea-actions">
                <button
                  type="button"
                  className="icon-btn"
                  aria-label={t("speak.hearIt")}
                  onClick={() => onSpeak({ label: idea.encouragement })}
                >
                  <Volume2 size={15} />
                </button>
                <button
                  type="button"
                  className="primary-btn"
                  onClick={() => onNavigate(idea.category, idea.lessonId)}
                >
                  {t("teacher.openLesson")} <ChevronRight size={16} aria-hidden="true" />
                </button>
              </div>
            </article>
          )}

          <p className="teacher-ask">{t("teacher.pick")}</p>

          <div className="teacher-topics">
            {TEACHER_TOPICS.map((entry) => (
              <button
                key={entry.id}
                type="button"
                className="teacher-topic"
                onClick={() => startTopic(entry.id)}
              >
                <img src={entry.photo} alt="" aria-hidden="true" />
                <span aria-hidden="true">{entry.emoji}</span>
                <strong>{t(entry.labelKey)}</strong>
              </button>
            ))}
          </div>

          <p className="teacher-privacy">
            <ShieldCheck size={15} aria-hidden="true" /> {t("teacher.privacy")}
          </p>
        </>
      )}

      {topic && !finished && step && (
        <>
          <div className="teacher-progress" aria-hidden="true">
            {steps.map((entry, position) => (
              <span key={entry.ask.en} className={position <= index ? "done" : ""} />
            ))}
            <small>{t("teacher.step", { current: index + 1, total: steps.length })}</small>
          </div>

          <div className="teacher-bubble">
            <span className="teacher-avatar small" aria-hidden="true">🤖</span>
            <div>
              <p>{lineIn(step.ask, language)}</p>
              <div className="teacher-hear">
                <button
                  type="button"
                  className="icon-btn"
                  aria-label={t("speak.hearIt")}
                  onClick={() => onSpeak({ label: lineIn(step.ask, language) })}
                >
                  <Volume2 size={15} />
                </button>
                <button
                  type="button"
                  className="icon-btn"
                  aria-label={t("speak.slowly")}
                  onClick={() => onSpeak({ label: lineIn(step.ask, language) }, { rate: 0.55 })}
                >
                  <Gauge size={15} />
                </button>
              </div>
            </div>
          </div>

          {feedback ? (
            <div className={`teacher-bubble feedback ${feedback.ok ? "ok" : "no"}`} role="status">
              <span className="teacher-avatar small" aria-hidden="true">
                {feedback.ok ? <CheckCircle2 size={18} /> : "🤖"}
              </span>
              <div>
                <p>{feedback.text}</p>
                <button
                  type="button"
                  className="icon-btn"
                  aria-label={t("speak.hearIt")}
                  onClick={() => onSpeak({ label: feedback.text })}
                >
                  <Volume2 size={15} />
                </button>
              </div>
            </div>
          ) : (
            <div className="teacher-choices">
              {step.choices.map((choice, choiceIndex) => (
                <button
                  key={choice.en}
                  type="button"
                  onClick={() => choose(choiceIndex)}
                >
                  {lineIn(choice, language)}
                </button>
              ))}
            </div>
          )}

          {feedback && (
            <div className="teacher-next">
              <button type="button" className="primary-btn" onClick={next}>
                {index + 1 >= steps.length ? t("teacher.finish") : t("teacher.next")}
                <ChevronRight size={16} aria-hidden="true" />
              </button>
            </div>
          )}
        </>
      )}

      {topic && finished && (
        <div className="teacher-finish">
          <div className="celebrate-stars" aria-hidden="true">
            {[1, 2, 3].map((star) => (
              <Sparkles
                key={star}
                size={40}
                className={star <= Math.max(1, Math.round((correct / steps.length) * 3)) ? "earned" : "empty"}
              />
            ))}
          </div>

          <h2>{t("teacher.done")}</h2>
          <p className="step-copy">{t("teacher.score", { correct, total: steps.length })}</p>

          <div className="teacher-finish-actions">
            <button type="button" className="primary-btn" onClick={leaveTopic}>
              {t("teacher.again")}
            </button>
            <button type="button" className="secondary-btn" onClick={() => onNavigate("home")}>
              {t("teacher.back")}
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
