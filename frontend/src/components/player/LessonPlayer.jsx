import { useMemo, useState } from "react";

import SentenceStep from "./SentenceStep";
import { X } from "lucide-react";

import { buildLessonPlan, starsFor } from "../../modules/activities";
import { getLessonImage } from "../../modules/images";
import { api } from "../../services/api";
import {
  CelebrateStep,
  ChallengeStep,
  DiscoverStep,
  ListenStep,
  PractiseStep
} from "./PlayerSteps";

const STEP_LABELS = {
  discover: "Look",
  listen: "Listen",
  practise: "Practise",
  challenge: "Challenge",
  celebrate: "Stars"
};

/**
 * The shared lesson experience: discover → listen → practise → challenge →
 * celebrate. Every learning area uses this player; only the content changes.
 */
export default function LessonPlayer({ lesson, items, category, studentId, speak, onExit, onFinish, t = () => "" }) {
  const plan = useMemo(
    () => buildLessonPlan({ lesson, items, category }),
    [lesson, items, category]
  );

  const [stepIndex, setStepIndex] = useState(0);
  const [score, setScore] = useState({ correct: 0, answered: 0 });

  const step = plan.steps[stepIndex];
  const next = () => setStepIndex((index) => Math.min(index + 1, plan.steps.length - 1));

  function handleAnswer({ key, isCorrect, durationMs, type }) {
    setScore((previous) => ({
      correct: previous.correct + (isCorrect ? 1 : 0),
      answered: previous.answered + 1
    }));

    if (!studentId) return;

    api
      .recordAttempt({
        studentId,
        lessonId: lesson.id,
        activityType: type === "quiz" ? "quiz" : "match",
        activityKey: key,
        isCorrect,
        durationMs
      })
      .catch(() => {
        // A lost attempt must never interrupt the lesson; progress still saves.
      });
  }

  function finish() {
    const total = Math.max(score.answered, plan.totalQuestions, 1);
    onFinish(starsFor(score.correct, total));
  }

  return (
    <section className="player" aria-label={`${lesson.title} lesson player`}>
      <header className="player-head">
        <div>
          <span className="eyebrow">{t("player.lessonPlayer")}</span>
          <h2>{lesson.title}</h2>
        </div>

        <div className="player-progress" aria-hidden="true">
          {plan.steps.map((entry, index) => (
            <span
              key={entry}
              className={`player-dot ${index === stepIndex ? "active" : ""} ${index < stepIndex ? "done" : ""}`}
            >
              {t(`player.${entry}`) || STEP_LABELS[entry]}
            </span>
          ))}
        </div>

        <button type="button" className="icon-btn" aria-label={t("player.leave")} onClick={onExit}>
          <X size={18} />
        </button>
      </header>

      <div className="player-body">
        {step === "discover" && (
          <DiscoverStep
            lesson={lesson}
            photo={getLessonImage(lesson.slug)}
            speak={speak}
            onNext={next}
            t={t}
          />
        )}

        {step === "listen" && (
          category === "speaking" || category === "manners" ? (
            <SentenceStep
              items={items}
              photo={getLessonImage(lesson.slug)}
              speak={speak}
              onNext={next}
              invert={category === "manners" || lesson.slug === "conversations"}
              t={t}
            />
          ) : (
            <ListenStep items={items} speak={speak} onNext={next} t={t} />
          )
        )}

        {step === "practise" && (
          <PractiseStep plan={plan} speak={speak} onAnswer={handleAnswer} onNext={next} t={t} />
        )}

        {step === "challenge" && (
          <ChallengeStep plan={plan} speak={speak} onAnswer={handleAnswer} onNext={next} t={t} />
        )}

        {step === "celebrate" && (
          <CelebrateStep
            stars={starsFor(score.correct, Math.max(score.answered, plan.totalQuestions, 1))}
            correct={score.correct}
            total={Math.max(score.answered, plan.totalQuestions)}
            onFinish={finish}
            t={t}
          />
        )}
      </div>
    </section>
  );
}
