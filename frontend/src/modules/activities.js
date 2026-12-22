import { getItemImage } from "./images";

/** Areas where the practise step becomes handwriting on the practice paper. */
const TRACE_CATEGORIES = new Set(["writing", "mathematics"]);

function shuffle(list) {
  const copy = [...list];
  for (let index = copy.length - 1; index > 0; index -= 1) {
    const swap = Math.floor(Math.random() * (index + 1));
    [copy[index], copy[swap]] = [copy[swap], copy[index]];
  }
  return copy;
}

function pickDistractors(pool, targetIndex, count) {
  const chosen = [];
  let cursor = targetIndex + 1;

  while (chosen.length < count && chosen.length < pool.length - 1) {
    const candidate = pool[cursor % pool.length];
    if (candidate !== pool[targetIndex] && !chosen.includes(candidate)) chosen.push(candidate);
    cursor += 1;
  }

  return chosen;
}

/**
 * Turns any lesson's content into the five-step lesson plan:
 * discover → listen → practise → challenge → celebrate.
 *
 * The same function serves letters, animals, groceries and sums, because the
 * steps only depend on the shape of the content, not on the subject.
 */
export function buildLessonPlan({ lesson, items, category }) {
  const picturePool = items.filter((item) => getItemImage(item[0]));
  const usePictures = picturePool.length >= 3;
  const pool = usePictures ? picturePool : items;
  const rounds = Math.min(3, pool.length);

  const quizRounds = [];
  for (let index = 0; index < rounds; index += 1) {
    const target = pool[index];
    const distractors = pickDistractors(pool, index, 2);
    quizRounds.push({
      key: `quiz-${index}`,
      target,
      options: shuffle([target, ...distractors])
    });
  }

  const trace = TRACE_CATEGORIES.has(category) && items.length > 0;

  return {
    steps: ["discover", "listen", "practise", "challenge", "celebrate"],
    pictureMode: usePictures,
    trace,
    traceGuides: trace ? items.slice(0, 3).map((item) => item[0]) : [],
    practiseRounds: trace ? [] : quizRounds,
    quizRounds,
    totalQuestions: quizRounds.length
  };
}

/** 1 star for finishing, 3 for a strong score, 2 in between. */
export function starsFor(correct, total) {
  if (total === 0) return 1;
  const ratio = correct / total;
  if (ratio >= 0.9) return 3;
  if (ratio >= 0.6) return 2;
  return 1;
}
