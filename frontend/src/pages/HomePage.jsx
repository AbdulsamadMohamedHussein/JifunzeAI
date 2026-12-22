import { ChevronRight, Flame, Play, Sparkles, Star, Trophy } from "lucide-react";

import HeroScene from "../components/art/HeroScene";
import GoalRing from "../components/ui/GoalRing";
import ModuleCard from "../components/ui/ModuleCard";
import { getLessonImage } from "../modules/images";

function HomeSkeleton() {
  return (
    <div className="home-skeleton" aria-hidden="true">
      <div className="skeleton skeleton-hero" />
      <div className="skeleton-row">
        <div className="skeleton skeleton-tile" />
        <div className="skeleton skeleton-tile" />
        <div className="skeleton skeleton-tile" />
      </div>
      <div className="skeleton-row">
        <div className="skeleton skeleton-card" />
        <div className="skeleton skeleton-card" />
        <div className="skeleton skeleton-card" />
      </div>
    </div>
  );
}

export default function HomePage({
  student,
  home,
  loading,
  modules,
  categoryCounts,
  stars,
  completedLessons,
  searchActive,
  onNavigate,
  onSpeak,
  onContinue,
  t = () => ""
}) {
  const name = student?.name || t("home.littleExplorer");
  const level = home?.level;
  const streak = home?.streak?.days ?? 0;
  const continueLearning = home?.continueLearning ?? null;
  const recommendation = home?.recommendation ?? null;
  const lessonsToday = home?.today?.lessons ?? 0;
  const goalLessons = home?.today?.goalLessons ?? 1;

  const hour = new Date().getHours();
  const greeting = t(
    hour < 12 ? "home.greetingMorning" : hour < 17 ? "home.greetingAfternoon" : "home.greetingEvening"
  );

  const startTarget = continueLearning?.category || recommendation?.slug || "reading";

  function startLearning() {
    onSpeak({ label: t("home.letsLearn", { name }) });
    onNavigate(startTarget, continueLearning?.lessonId);
  }

  if (loading && !home && !searchActive) {
    return <HomeSkeleton />;
  }

  return (
    <>
      <section className="home-hero">
        <div className="home-hero-copy">
          {level && (
            <span className="level-pill">
              <Sparkles size={13} aria-hidden="true" />
              {t("home.levelPill", { level: level.level, name: level.name })}
            </span>
          )}

          <h1>{t("home.greeting", { greeting, name })}</h1>
          <p>
            {continueLearning
              ? t("home.continueWhere", { title: continueLearning.title })
              : t("home.firstAdventure")}
          </p>

          <div className="home-hero-actions">
            <button type="button" className="primary-btn" onClick={startLearning}>
              <Play size={16} aria-hidden="true" />
              {continueLearning ? t("home.continue") : t("home.start")}
            </button>
            <button
              type="button"
              className="ghost-btn"
              onClick={() => onNavigate(recommendation?.slug || "pictures")}
            >
              {t("home.tryNewShort")}
            </button>
          </div>

          <ul className="hero-stats">
            <li>
              <Flame size={16} aria-hidden="true" />
              <strong>{streak}</strong> {t(streak === 1 ? "home.dayLabelOne" : "home.dayLabelMany")}
            </li>
            <li>
              <Star size={16} aria-hidden="true" />
              <strong>{stars}</strong> {t("home.starsLabel")}
            </li>
            <li>
              <Trophy size={16} aria-hidden="true" />
              <strong>{completedLessons}</strong> {t("home.lessonsLabel")}
            </li>
          </ul>
        </div>

        <div className="home-hero-art">
          <HeroScene />
        </div>
      </section>

      <section className="home-today" aria-label={t("home.goalAria")}>
        <article className="today-card">
          <GoalRing done={lessonsToday} goal={goalLessons} label={t("home.goalAria")} />
          <div>
            <h3>{lessonsToday >= goalLessons ? t("home.goalReached") : t("home.todaysGoal")}</h3>
            <p>
              {lessonsToday >= goalLessons
                ? t("home.goalBonus")
                : goalLessons === 1
                  ? t("home.goalOne")
                  : t("home.goalMany", { count: goalLessons })}
            </p>
          </div>
        </article>

        <article className="today-card">
          <span className="today-icon streak" aria-hidden="true">
            <Flame size={20} />
          </span>
          <div>
            <h3>{streak > 0 ? t("home.dayStreakTitle", { count: streak }) : t("home.startStreak")}</h3>
            <p>{streak > 0 ? t("home.keepStreak") : t("home.beginStreak")}</p>
          </div>
        </article>

        <article className="today-card">
          <span className="today-icon level" aria-hidden="true">
            <Star size={20} />
          </span>
          <div>
            <h3>{level ? level.name : t("home.littleExplorer")}</h3>
            <p>
              {level?.nextName
                ? t("home.starsToNext", { count: level.starsToNextLevel, name: level.nextName })
                : t("home.topLevel")}
            </p>
          </div>
        </article>
      </section>

      {continueLearning && !searchActive && (
        <section className="continue-card">
          <img
            className="continue-photo"
            src={getLessonImage(continueLearning.slug) || "/images/lessons/reading-practice.jpg"}
            alt=""
            aria-hidden="true"
          />
          <div className="continue-copy">
            <span className="eyebrow">{continueLearning.categoryName || t("home.keepGoing")}</span>
            <h2>{continueLearning.title}</h2>
            <p>{continueLearning.status === "completed" ? t("home.replay") : t("home.carryOn")}</p>
          </div>
          <button
            type="button"
            className="primary-btn"
            onClick={() => onContinue(continueLearning)}
          >
            {t("home.keepGoing")} <ChevronRight size={16} aria-hidden="true" />
          </button>
        </section>
      )}

      <div className="section-heading">
        <div>
          <h2>{searchActive ? t("home.matching") : t("home.chooseArea")}</h2>
          <p>{searchActive ? t("home.pickClosest") : t("home.everyColour")}</p>
        </div>
      </div>

      {modules.length === 0 ? (
        <p className="empty-state">{t("home.noMatch")}</p>
      ) : (
        <div className="module-grid">
          {modules.map((module) => (
            <ModuleCard
              key={module.slug}
              module={module}
              lessonCount={categoryCounts[module.slug]}
              onSelect={onNavigate}
            />
          ))}
        </div>
      )}

      <section className="bottom-row">
        <div className="daily-card">
          <span>🌟 {t("home.tryNew")}</span>
          <h3>{recommendation ? recommendation.name : "Picture Learning"}</h3>
          <p>{recommendation ? t("home.tryNewBody") : t("home.tryNewPrompt")}</p>
          <button
            type="button"
            onClick={() => onNavigate(recommendation?.slug || "pictures")}
          >
            {t("home.challenge")}
          </button>
        </div>

        <div className="progress-card">
          <span>🏆 {t("home.achievement")}</span>
          <h3>
            <Trophy size={18} aria-hidden="true" /> {t("home.starsCollected", { count: stars })}
          </h3>
          <p>{t("home.achievementLine", { count: completedLessons })}</p>
          <div className="star-row" aria-hidden="true">
            {"⭐".repeat(Math.min(stars, 8)) || <Sparkles size={18} />}
          </div>
        </div>
      </section>
    </>
  );
}
