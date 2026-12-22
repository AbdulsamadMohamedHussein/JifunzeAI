import { Ear, Play, RotateCcw, Star, ArrowRight, Volume2 } from "lucide-react";
import { useState } from "react";

import AnswerGrid from "./AnswerGrid";
import PracticePaper from "../practice/PracticePaper";
import LessonImage from "../ui/LessonImage";
import { getItemImage } from "../../modules/images";

export function DiscoverStep({ lesson, photo, speak, onNext, t = () => "" }) {
  function hearIt() {
    speak(`${lesson.title}. ${lesson.description || t("player.discoverDefault")}`, { rate: 0.8 });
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
          <Volume2 size={16} aria-hidden="true" /> {t("player.hearIt")}
        </button>
        <button type="button" className="primary-btn" onClick={onNext}>
          {t("player.letsListen")} <ArrowRight size={16} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}

export function ListenStep({ items, speak, onNext, t = () => "" }) {
  const cards = items.slice(0, 9);

  return (
    <div className="step step-listen">
      <h2>
        <Ear size={20} aria-hidden="true" /> {t("player.listenTitle")}
      </h2>
      <p className="step-copy">{t("player.listenCopy")}</p>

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
                  aria-label={t("player.hear", { name: label })}
                  onClick={() => speak(label, { rate: 0.85 })}
                >
                  <Play size={15} />
                </button>
                <button
                  type="button"
                  className="icon-btn"
                  aria-label={t("player.hearSlow", { name: label })}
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
          {t("player.practiseNext")} <ArrowRight size={16} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}

export function PractiseStep({ plan, speak, onAnswer, onNext, t = () => "" }) {
  const [guideIndex, setGuideIndex] = useState(0);
  const [quizDone, setQuizDone] = useState(false);

  if (plan.trace) {
    const guide = plan.traceGuides[guideIndex] || "Aa";
    const isLast = guideIndex >= plan.traceGuides.length - 1;

    return (
      <div className="step step-practise">
        <h2>{t("player.traceTitle")}</h2>
        <p className="step-copy">{t("player.traceCopy")}</p>

        <PracticePaper
          guide={guide}
          caption={t("player.traceCount", {
            guide,
            index: guideIndex + 1,
            total: plan.traceGuides.length
          })}
        />

        <div className="player-actions">
          <button
            type="button"
            className="secondary-btn"
            onClick={() => (isLast ? setGuideIndex(0) : setGuideIndex(guideIndex + 1))}
          >
            {isLast ? t("player.startAgain") : t("player.nextGuide")}
          </button>
          <button type="button" className="primary-btn" onClick={onNext}>
            {t("player.practised")} <ArrowRight size={16} aria-hidden="true" />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="step step-practise">
      <h2>{t("player.practiseTitle")}</h2>
      <p className="step-copy">
        {plan.pictureMode ? t("player.picturePrompt") : t("player.matchPrompt")}
      </p>

      <AnswerGrid
        rounds={plan.practiseRounds}
        mode={plan.pictureMode ? "photo-to-name" : "text"}
        speak={speak}
        t={t}
        onAnswer={(answer) => onAnswer({ ...answer, type: "match" })}
        onComplete={() => setQuizDone(true)}
      />

      {quizDone && (
        <div className="player-actions">
          <button type="button" className="primary-btn" onClick={onNext}>
            {t("player.readyChallenge")} <ArrowRight size={16} aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  );
}

export function ChallengeStep({ plan, speak, onAnswer, onNext, t = () => "" }) {
  const [done, setDone] = useState(false);

  return (
    <div className="step step-challenge">
      <h2>{t("player.challengeTitle")}</h2>
      <p className="step-copy">
        {plan.pictureMode ? t("player.findPicture") : t("player.findWord")}
      </p>

      <AnswerGrid
        rounds={plan.quizRounds}
        mode={plan.pictureMode ? "name-to-picture" : "text"}
        speak={speak}
        t={t}
        onAnswer={(answer) => onAnswer({ ...answer, type: "quiz" })}
        onComplete={() => setDone(true)}
      />

      {done && (
        <div className="player-actions">
          <button type="button" className="primary-btn" onClick={onNext}>
            {t("player.seeStars")} <Star size={16} aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  );
}

export function CelebrateStep({ stars, correct, total, onFinish, t = () => "" }) {
  const message = stars >= 3
    ? t("player.excellent")
    : stars === 2
      ? t("player.great")
      : t("player.finished");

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
      <p className="step-copy">{t("player.scoreLine", { correct, total })}</p>

      <div className="player-actions">
        <button type="button" className="primary-btn" onClick={() => onFinish(stars)}>
          {t("player.saveStars")}
        </button>
      </div>
    </div>
  );
}
