import { Ear, Play, RotateCcw, Star, ArrowRight, Volume2 } from "lucide-react";
import { useState } from "react";

import AnswerGrid from "./AnswerGrid";
import PracticePaper from "../practice/PracticePaper";
import LessonImage from "../ui/LessonImage";
import { getItemImage } from "../../modules/images";

export function DiscoverStep({ lesson, photo, speak, onNext }) {
  function hearIt() {
    speak(
      `${lesson.title}. ${lesson.description || "Let us look at the picture together."}`,
      { rate: 0.8 }
    );
  }

  return (
    <div className="step step-discover">
      <LessonImage
        className="discover-photo"
        src={photo}
        alt={lesson.title}
        emoji={lesson.icon}
      />

      <h2>{lesson.title}</h2>
      <p className="step-copy">{lesson.description}</p>

      <div className="player-actions">
        <button type="button" className="secondary-btn" onClick={hearIt}>
          <Volume2 size={16} aria-hidden="true" /> Hear it
        </button>
        <button type="button" className="primary-btn" onClick={onNext}>
          Let&apos;s listen <ArrowRight size={16} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}

export function ListenStep({ items, speak, onNext }) {
  const cards = items.slice(0, 9);

  return (
    <div className="step step-listen">
      <h2>
        <Ear size={20} aria-hidden="true" /> Listen and repeat
      </h2>
      <p className="step-copy">Tap a picture, hear the word, then say it after the voice.</p>

      <div className="listen-grid">
        {cards.map((item) => {
          const [label, , emoji, pronunciation] = item;

          return (
            <div className="listen-card" key={label}>
              <LessonImage
                className="listen-photo"
                src={getItemImage(label)}
                alt={label}
                emoji={emoji}
              />
              <strong>{label}</strong>
              {pronunciation && <span className="listen-say">{pronunciation}</span>}

              <div className="listen-buttons">
                <button
                  type="button"
                  className="icon-btn"
                  aria-label={`Hear ${label}`}
                  onClick={() => speak(label, { rate: 0.85 })}
                >
                  <Play size={15} />
                </button>
                <button
                  type="button"
                  className="icon-btn"
                  aria-label={`Hear ${label} slowly`}
                  onClick={() => speak(label, { rate: 0.55 })}
                >
                  <RotateCcw size={15} />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      <div className="player-actions">
        <button type="button" className="primary-btn" onClick={onNext}>
          Now let&apos;s practise <ArrowRight size={16} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}

export function PractiseStep({ plan, speak, onAnswer, onNext }) {
  const [guideIndex, setGuideIndex] = useState(0);
  const [quizDone, setQuizDone] = useState(false);

  if (plan.trace) {
    const guide = plan.traceGuides[guideIndex] || "Aa";
    const isLast = guideIndex >= plan.traceGuides.length - 1;

    return (
      <div className="step step-practise">
        <h2>Trace it with your finger</h2>
        <p className="step-copy">Follow the faded guide, then try it once on your own.</p>

        <PracticePaper guide={guide} caption={`${guide} · ${guideIndex + 1} of ${plan.traceGuides.length}`} />

        <div className="player-actions">
          <button
            type="button"
            className="secondary-btn"
            onClick={() => (isLast ? setGuideIndex(0) : setGuideIndex(guideIndex + 1))}
          >
            {isLast ? "Start again" : "Next guide"}
          </button>
          <button type="button" className="primary-btn" onClick={onNext}>
            I practised it <ArrowRight size={16} aria-hidden="true" />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="step step-practise">
      <h2>Practise</h2>
      <p className="step-copy">
        {plan.pictureMode
          ? "Look at the picture and choose the right name."
          : "Find the one that matches."}
      </p>

      <AnswerGrid
        rounds={plan.practiseRounds}
        mode={plan.pictureMode ? "photo-to-name" : "text"}
        speak={speak}
        onAnswer={(answer) => onAnswer({ ...answer, type: "match" })}
        onComplete={() => setQuizDone(true)}
      />

      {quizDone && (
        <div className="player-actions">
          <button type="button" className="primary-btn" onClick={onNext}>
            Ready for the challenge <ArrowRight size={16} aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  );
}

export function ChallengeStep({ plan, speak, onAnswer, onNext }) {
  const [done, setDone] = useState(false);

  return (
    <div className="step step-challenge">
      <h2>Challenge time</h2>
      <p className="step-copy">
        {plan.pictureMode ? "Find the right picture." : "Find the right word."}
      </p>

      <AnswerGrid
        rounds={plan.quizRounds}
        mode={plan.pictureMode ? "name-to-picture" : "text"}
        speak={speak}
        onAnswer={(answer) => onAnswer({ ...answer, type: "quiz" })}
        onComplete={() => setDone(true)}
      />

      {done && (
        <div className="player-actions">
          <button type="button" className="primary-btn" onClick={onNext}>
            See my stars <Star size={16} aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  );
}

export function CelebrateStep({ stars, correct, total, onFinish }) {
  const message =
    stars >= 3
      ? "Excellent work! You know this lesson very well."
      : stars === 2
        ? "Great learning! One more round will make it perfect."
        : "You finished the lesson. Every try makes you stronger.";

  return (
    <div className="step step-celebrate">
      <div className="celebrate-stars" aria-hidden="true">
        {[1, 2, 3].map((index) => (
          <Star
            key={index}
            size={46}
            className={index <= stars ? "earned" : "empty"}
            fill={index <= stars ? "#ffca51" : "none"}
          />
        ))}
      </div>

      <h2>{message}</h2>
      <p className="step-copy">
        You answered {correct} of {total} questions correctly.
      </p>

      <div className="player-actions">
        <button type="button" className="primary-btn" onClick={() => onFinish(stars)}>
          Save my stars
        </button>
      </div>
    </div>
  );
}
