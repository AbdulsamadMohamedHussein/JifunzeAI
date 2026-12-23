/**
 * Badges are computed from progress that already exists — nothing extra is
 * stored, so a badge can never drift out of date and there is no migration to
 * run. A badge is earned when a measured value reaches its target.
 */
const { query, queryOne } = require("../database/connection");

const BADGES = [
  { code: "first_lesson", emoji: "📘", title: "First Step", metric: "completed", target: 1 },
  { code: "five_lessons", emoji: "🌱", title: "Little Learner", metric: "completed", target: 5 },
  { code: "ten_lessons", emoji: "🏅", title: "Busy Bee", metric: "completed", target: 10 },
  { code: "star_collector", emoji: "⭐", title: "Star Collector", metric: "stars", target: 10 },
  { code: "perfect_lesson", emoji: "💯", title: "All Three Stars", metric: "perfect", target: 1 },
  { code: "streak_three", emoji: "🔥", title: "Three Days Running", metric: "streak", target: 3 },
  { code: "explorer", emoji: "🧭", title: "Explorer", metric: "areas", target: 3 },
  { code: "reader", emoji: "📖", title: "Reader", metric: "reading", target: 3 }
];

/**
 * Counts consecutive days ending today (or yesterday, so a child who has not
 * opened the app yet today keeps the streak they earned).
 */
function countStreak(days, today) {
  if (!Array.isArray(days) || days.length === 0) return 0;

  const unique = [...new Set(days)].sort().reverse();
  const dayMs = 24 * 60 * 60 * 1000;
  const toTime = (value) => new Date(`${value}T00:00:00`).getTime();
  const base = toTime(today);
  const first = toTime(unique[0]);

  if (first !== base && first !== base - dayMs) return 0;

  let streak = 1;

  for (let index = 1; index < unique.length; index += 1) {
    if (toTime(unique[index - 1]) - toTime(unique[index]) !== dayMs) break;
    streak += 1;
  }

  return streak;
}

function evaluate(stats) {
  const badges = BADGES.map((badge) => {
    const value = Number(stats?.[badge.metric] || 0);
    const earned = value >= badge.target;

    return {
      code: badge.code,
      emoji: badge.emoji,
      title: badge.title,
      metric: badge.metric,
      target: badge.target,
      value: Math.min(value, badge.target),
      earned
    };
  });

  const nextBadge = badges
    .filter((badge) => !badge.earned)
    .sort((a, b) => b.value / b.target - a.value / a.target)[0] || null;

  return {
    badges,
    earnedCount: badges.filter((badge) => badge.earned).length,
    nextBadge
  };
}

function getAchievements(studentId, today) {
  const totals = queryOne(
    `SELECT COUNT(*) AS completed,
            COALESCE(SUM(stars), 0) AS stars,
            COALESCE(SUM(CASE WHEN stars = 3 THEN 1 ELSE 0 END), 0) AS perfect
       FROM progress
      WHERE student_id = ? AND status = 'completed'`,
    [studentId]
  );

  const days = query(
    `SELECT DISTINCT date(last_activity_at, 'localtime') AS day
       FROM progress
      WHERE student_id = ?
      ORDER BY day DESC
      LIMIT 60`,
    [studentId]
  ).map((row) => row.day);

  const areas = queryOne(
    `SELECT COUNT(DISTINCT l.category_id) AS areas
       FROM progress p
       JOIN lessons l ON l.id = p.lesson_id
      WHERE p.student_id = ? AND p.status = 'completed'`,
    [studentId]
  );

  const reading = queryOne(
    `SELECT COUNT(*) AS reading
       FROM progress p
       JOIN lessons l ON l.id = p.lesson_id
       JOIN lesson_categories c ON c.id = l.category_id
      WHERE p.student_id = ? AND p.status = 'completed' AND c.slug = 'reading'`,
    [studentId]
  );

  const stats = {
    completed: totals?.completed || 0,
    stars: totals?.stars || 0,
    perfect: totals?.perfect || 0,
    areas: areas?.areas || 0,
    reading: reading?.reading || 0,
    streak: countStreak(days, today)
  };

  return { ...stats, ...evaluate(stats) };
}

module.exports = { BADGES, countStreak, evaluate, getAchievements };
