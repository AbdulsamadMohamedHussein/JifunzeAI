import { ChevronRight, Flame, Play, Sparkles, Star, Trophy } from "lucide-react";

import HeroScene from "../components/art/HeroScene";
import GoalRing from "../components/ui/GoalRing";
import ModuleCard from "../components/ui/ModuleCard";
import { getLessonImage } from "../modules/images";

function greeting() {
  const hour = new Date().getHours();
  if (hour < 12) return "Good morning";
  if (hour < 17) return "Good afternoon";
  return "Good evening";
}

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
  const name = student?.name || "Little Explorer";
  const level = home?.level;
  const streak = home?.streak?.days ?? 0;
  const continueLearning = home?.continueLearning ?? null;
  const recommendation = home?.recommendation ?? null;
  const lessonsToday = home?.today?.lessons ?? 0;
  const goalLessons = home?.today?.goalLessons ?? 1;

  const startTarget = continueLearning?.category || recommendation?.slug || "reading";

  function startLearning() {
    onSpeak({ label: `Let us learn together, ${name}!` });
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
              <Sparkles size={13} aria-hidden="true" /> Level {level.level} · {level.name}
            </span>
          )}

          <h1>{greeting()}, {name}! 👋</h1>
          <p>
            {continueLearning
              ? `You were learning ${continueLearning.title}. Shall we carry on?`
              : "Your first adventure is waiting. Pick a colour, a sound and a story."}
          </p>

          <div className="home-hero-actions">
            <button type="button" className="primary-btn" onClick={startLearning}>
              <Play size={16} aria-hidden="true" />
              {continueLearning ? t("home.continue") || "Continue learning" : t("home.start") || "Start learning"}
            </button>
            <button
              type="button"
              className="ghost-btn"
              onClick={() => onNavigate(recommendation?.slug || "pictures")}
            >
              {t("home.tryNew") || "Try something new"}
            </button>
          </div>

          <ul className="hero-stats">
            <li>
              <Flame size={16} aria-hidden="true" />
              <strong>{streak}</strong> day{streak === 1 ? "" : "s"} in a row
            </li>
            <li>
              <Star size={16} aria-hidden="true" />
              <strong>{stars}</strong> stars
            </li>
            <li>
              <Trophy size={16} aria-hidden="true" />
              <strong>{completedLessons}</strong> lessons finished
            </li>
          </ul>
        </div>

        <div className="home-hero-art">
          <HeroScene />
        </div>
      </section>

      <section className="home-today" aria-label="Today">
        <article className="today-card">
          <GoalRing done={lessonsToday} goal={goalLessons} label="today" />
          <div>
            <h3>{lessonsToday >= goalLessons ? "Goal reached!" : t("home.todaysGoal") || "Today's goal"}</h3>
            <p>
              {lessonsToday >= goalLessons
                ? "Wonderful. One more lesson is a bonus!"
                : `Finish ${goalLessons === 1 ? "one lesson" : `${goalLessons} lessons`} today.`}
            </p>
          </div>
        </article>

        <article className="today-card">
          <span className="today-icon streak" aria-hidden="true">
            <Flame size={20} />
          </span>
          <div>
            <h3>{streak > 0 ? `${streak} day streak` : "Start a streak"}</h3>
            <p>{streak > 0 ? "Learn today to keep it alive." : "Learn today and begin."}</p>
          </div>
        </article>

        <article className="today-card">
          <span className="today-icon level" aria-hidden="true">
            <Star size={20} />
          </span>
          <div>
            <h3>{level ? level.name : "Little Explorer"}</h3>
            <p>
              {level?.nextName
                ? `${level.starsToNextLevel} more stars to ${level.nextName}`
                : "Top level reached. Keep practising!"}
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
            <span className="eyebrow">{continueLearning.categoryName || "Keep going"}</span>
            <h2>{continueLearning.title}</h2>
            <p>
              {continueLearning.status === "completed"
                ? "You finished this one. Play it again or try something new."
                : "Carry on from where you stopped."}
            </p>
          </div>
          <button
            type="button"
            className="primary-btn"
            onClick={() => onContinue(continueLearning)}
          >
            Keep going <ChevronRight size={16} aria-hidden="true" />
          </button>
        </section>
      )}

      <div className="section-heading">
        <div>
          <h2>{searchActive ? "Matching adventures" : t("home.chooseArea") || "Choose a learning area"}</h2>
          <p>{searchActive ? "Pick the closest match." : t("home.everyColour") || "Every colour is a new adventure."}</p>
        </div>
      </div>

      {modules.length === 0 ? (
        <p className="empty-state">No learning area matches that word. Try “reading” or “animals”.</p>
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
          <span>🌟 TRY SOMETHING NEW</span>
          <h3>{recommendation ? recommendation.name : "Picture Learning"}</h3>
          <p>
            {recommendation
              ? "This area needs a little love. Let us explore it together."
              : "Look around you. Can you name three things?"}
          </p>
          <button
            type="button"
            onClick={() => onNavigate(recommendation?.slug || "pictures")}
          >
            Take the challenge
          </button>
        </div>

        <div className="progress-card">
          <span>🏆 MY ACHIEVEMENT</span>
          <h3>
            <Trophy size={18} aria-hidden="true" /> {stars} Stars collected
          </h3>
          <p>{completedLessons} lessons finished. Every little step makes you smarter!</p>
          <div className="star-row" aria-hidden="true">
            {"⭐".repeat(Math.min(stars, 8)) || <Sparkles size={18} />}
          </div>
        </div>
      </section>
    </>
  );
}
