import { ChevronRight, Sparkles, Trophy } from "lucide-react";

import ModuleCard from "../components/ui/ModuleCard";

function greeting() {
  const hour = new Date().getHours();
  if (hour < 12) return "Good morning";
  if (hour < 17) return "Good afternoon";
  return "Good evening";
}

export default function HomePage({
  student,
  modules,
  categoryCounts,
  stars,
  completedLessons,
  searchActive,
  onNavigate,
  onSpeak
}) {
  return (
    <>
      <section className="welcome-banner">
        <div className="welcome-copy">
          <span className="eyebrow">YOUR DAILY ADVENTURE ✨</span>
          <h1>{greeting()}, {student?.name || "Little Explorer"}! 👋</h1>
          <p>Are you ready to discover something amazing today?</p>
          <button
            type="button"
            className="primary-btn"
            onClick={() => {
              onSpeak({ label: `${greeting()}, ${student?.name || "little explorer"}. Let us learn together!` });
              onNavigate("reading");
            }}
          >
            Start learning <ChevronRight size={17} aria-hidden="true" />
          </button>
        </div>
        <div className="hero-art" aria-hidden="true">👧🏽📚🌈</div>
        <div className="floating-star" aria-hidden="true">⭐</div>
      </section>

      <div className="section-heading">
        <div>
          <h2>{searchActive ? "Matching adventures" : "What shall we learn today?"}</h2>
          <p>{searchActive ? "Pick the closest match." : "Choose your favourite adventure!"}</p>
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
          <span>🌟 TODAY&apos;S CHALLENGE</span>
          <h3>Learn three new words!</h3>
          <p>Look around you. Can you name three things?</p>
          <button type="button" onClick={() => onNavigate("pictures")}>Take the challenge</button>
        </div>

        <div className="progress-card">
          <span>🏆 MY ACHIEVEMENT</span>
          <h3><Trophy size={18} aria-hidden="true" /> {stars} Stars collected</h3>
          <p>{completedLessons} lessons finished. Every little step makes you smarter!</p>
          <div className="star-row" aria-hidden="true">
            {"⭐".repeat(Math.min(stars, 8)) || <Sparkles size={18} />}
          </div>
        </div>
      </section>
    </>
  );
}
