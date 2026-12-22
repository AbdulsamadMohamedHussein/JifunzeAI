import { ChevronLeft, ChevronRight, Gauge, Volume2 } from "lucide-react";
import { useEffect, useState } from "react";

import LessonImage from "../ui/LessonImage";
import { getItemImage } from "../../modules/images";

/**
 * Speaking lessons need a different rhythm from the picture lessons: one short
 * sentence at a time, heard first and then repeated. The picture beside the
 * sentence carries the meaning so a child who cannot read yet still understands
 * what is being said.
 */
export default function SentenceStep({ lesson, items, photo, speak, onNext, t = () => "" }) {
  const [index, setIndex] = useState(0);
  const item = items[index] || items[0] || ["", "", ""];
  const isLast = index >= items.length - 1;

  // In the Conversations lesson the label names the situation ("Meeting
  // someone") and the detail is the sentence the child should repeat.
  const sentence = lesson?.slug === "conversations" ? item[1] : item[0];
  const hint = lesson?.slug === "conversations" ? item[0] : item[1];
  const picture = getItemImage(item[0]);

  useEffect(() => {
    speak(sentence, { rate: 0.8 });
    // Only when the card changes; replaying is done with the buttons.
  }, [index]);

  if (items.length === 0) return null;

  return (
    <div className="step step-sentence">
      <div className="sentence-head">
        <h2>{t("speak.listenTitle")}</h2>
        <p className="step-copy">{t("speak.instruction")}</p>
      </div>

      <article className="sentence-card" aria-live="polite">
        <LessonImage
          className="sentence-photo"
          src={picture || photo}
          alt=""
          emoji={item[2]}
        />

        <div className="sentence-body">
          <span className="sentence-eyebrow">{hint}</span>
          <p className="sentence-text">{sentence}</p>

          <div className="sentence-actions">
            <button
              type="button"
              className="primary-btn"
              onClick={() => speak(sentence, { rate: 0.9 })}
            >
              <Volume2 size={17} aria-hidden="true" /> {t("speak.hearIt")}
            </button>
            <button
              type="button"
              className="secondary-btn"
              onClick={() => speak(sentence, { rate: 0.55 })}
            >
              <Gauge size={17} aria-hidden="true" /> {t("speak.slowly")}
            </button>
          </div>

          <p className="sentence-repeat">{t("speak.repeat")}</p>
        </div>
      </article>

      <div className="sentence-nav">
        <button
          type="button"
          className="ghost-btn"
          onClick={() => setIndex((current) => Math.max(current - 1, 0))}
          disabled={index === 0}
        >
          <ChevronLeft size={16} aria-hidden="true" /> {t("speak.previous")}
        </button>

        <span className="sentence-count">
          {t("speak.count", { current: index + 1, total: items.length })}
        </span>

        <button
          type="button"
          className="primary-btn"
          onClick={() => (isLast ? onNext() : setIndex((current) => current + 1))}
        >
          {isLast ? t("speak.readyPractice") : t("speak.next")}
          <ChevronRight size={16} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
