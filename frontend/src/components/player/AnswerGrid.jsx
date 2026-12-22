import { Check, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { getItemImage } from "../../modules/images";

/**
 * Picture-based question grid used by both the practise and challenge steps.
 *
 * mode "photo-to-name": a photograph is shown, the child picks the right word.
 * mode "name-to-picture": a word is shown, the child picks the right photograph.
 *
 * Feedback is immediate, spoken and never punishing: a wrong answer simply
 * reveals the right one and moves on.
 */
export default function AnswerGrid({ rounds, mode, speak, onAnswer, onComplete, t = () => "" }) {
  const [roundIndex, setRoundIndex] = useState(0);
  const [picked, setPicked] = useState(null);
  const startedAt = useRef(Date.now());

  const round = rounds[roundIndex];
  const finished = roundIndex >= rounds.length;

  useEffect(() => {
    startedAt.current = Date.now();
  }, [roundIndex]);

  useEffect(() => {
    if (!picked) return undefined;

    const isCorrect = picked === round.target;
    const timer = setTimeout(() => {
      const next = roundIndex + 1;
      setPicked(null);
      setRoundIndex(next);
      if (next >= rounds.length) onComplete?.();
    }, isCorrect ? 900 : 1500);

    return () => clearTimeout(timer);
  }, [picked, round, roundIndex, rounds.length, onComplete]);

  if (finished) return null;

  const photoMode = mode === "name-to-picture";
  const textMode = mode === "text";
  const targetPhoto = getItemImage(round.target[0]);

  function choose(option) {
    if (picked) return;

    const isCorrect = option === round.target;
    setPicked(option);

    if (isCorrect) {
      speak?.(t("player.correctSay", { name: round.target[0] }));
    } else {
      speak?.(t("player.trySay", { name: round.target[0] }));
    }

    onAnswer?.({
      key: round.key,
      isCorrect,
      durationMs: Date.now() - startedAt.current
    });
  }

  return (
    <div className="answer-block">
      <div className="answer-prompt">
        <p className="answer-question">
          {photoMode
            ? t("player.whereIs", { name: round.target[0] })
            : textMode
              ? t("player.findSame")
              : t("player.whatIsThis")}
        </p>

        {photoMode && <span className="answer-word">{round.target[0]}</span>}
        {textMode && <span className="answer-word">{round.target[0]}</span>}
        {!photoMode && !textMode && (
          <img className="answer-photo" src={targetPhoto} alt={round.target[0]} />
        )}
      </div>

      <div className={`option-grid ${photoMode ? "with-photos" : ""}`}>
        {round.options.map((option) => {
          const isTarget = option === round.target;
          const isPicked = option === picked;
          const state = picked ? (isTarget ? "correct" : isPicked ? "wrong" : "muted") : "";

          return (
            <button
              key={option[0]}
              type="button"
              className={`option-card ${state}`}
              onClick={() => choose(option)}
              disabled={Boolean(picked)}
            >
              {photoMode ? (
                <img
                  className="option-photo"
                  src={getItemImage(option[0])}
                  alt={option[0]}
                  loading="eager"
                />
              ) : (
                <span className="option-label">{option[0]}</span>
              )}

              {picked && isTarget && (
                <span className="option-mark correct" aria-hidden="true"><Check size={16} /></span>
              )}
              {picked && isPicked && !isTarget && (
                <span className="option-mark wrong" aria-hidden="true"><X size={16} /></span>
              )}
            </button>
          );
        })}
      </div>

      <p className="answer-progress">
        {t("player.questionCount", { current: roundIndex + 1, total: rounds.length })}
      </p>
    </div>
  );
}
