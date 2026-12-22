const { query, queryOne } = require("../database/connection");
const HttpError = require("../utils/httpError");

const LESSON_COLUMNS = `
  l.id,
  l.slug,
  l.title,
  l.description,
  l.age_min AS ageMin,
  l.age_max AS ageMax,
  l.difficulty,
  l.duration_minutes AS durationMinutes,
  l.icon,
  l.is_offline_ready AS isOfflineReady,
  c.slug AS category,
  c.name AS categoryName
`;

function toLesson(row) {
  return row ? { ...row, isOfflineReady: row.isOfflineReady === 1 } : null;
}

function listCategories() {
  const rows = query(`
    SELECT
      c.id,
      c.slug,
      c.name,
      c.description,
      c.icon,
      c.color,
      c.sort_order AS sortOrder,
      COUNT(l.id) AS lessonCount
    FROM lesson_categories c
    LEFT JOIN lessons l ON l.category_id = c.id
    GROUP BY c.id
    ORDER BY c.sort_order, c.name
  `);

  return rows;
}

function findCategory(slug) {
  return queryOne("SELECT id, slug, name FROM lesson_categories WHERE slug = ?", [slug]);
}

function listLessons(categorySlug) {
  if (categorySlug) {
    const category = findCategory(categorySlug);
    if (!category) throw HttpError.notFound("That learning area does not exist.", "CATEGORY_NOT_FOUND");

    return query(`
      SELECT ${LESSON_COLUMNS}
      FROM lessons l
      JOIN lesson_categories c ON c.id = l.category_id
      WHERE c.slug = ?
      ORDER BY l.difficulty, l.title
    `, [categorySlug]).map(toLesson);
  }

  return query(`
    SELECT ${LESSON_COLUMNS}
    FROM lessons l
    JOIN lesson_categories c ON c.id = l.category_id
    ORDER BY c.sort_order, l.difficulty, l.title
  `).map(toLesson);
}

function getLesson(id) {
  const lesson = queryOne(`
    SELECT ${LESSON_COLUMNS}
    FROM lessons l
    JOIN lesson_categories c ON c.id = l.category_id
    WHERE l.id = ?
  `, [id]);

  if (!lesson) throw HttpError.notFound("That lesson does not exist.", "LESSON_NOT_FOUND");

  return toLesson(lesson);
}

/**
 * Lesson content for one lesson in the requested language. Falls back to
 * English when that language has no translation yet, and reports which
 * language was actually returned so the interface never pretends.
 */
function getLessonContent(id, language = "en") {
  const lesson = getLesson(id);
  const safeLanguage = language === "sw" ? "sw" : "en";

  const requested = queryOne(
    "SELECT payload FROM lesson_content WHERE lesson_id = ? AND language_code = ?",
    [id, safeLanguage]
  );

  const fallback = requested
    ? null
    : queryOne("SELECT payload FROM lesson_content WHERE lesson_id = ? AND language_code = 'en'", [id]);

  const row = requested || fallback;
  if (!row) {
    return { lessonId: id, language: "en", fallback: false, content: null };
  }

  return {
    lessonId: id,
    language: requested ? safeLanguage : "en",
    fallback: !requested && safeLanguage !== "en",
    content: JSON.parse(row.payload)
  };
}

module.exports = { listCategories, listLessons, getLesson, getLessonContent };
