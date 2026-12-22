const lessonService = require("../services/lessonService");
const { requireRouteId } = require("../utils/validation");

function listCategories(req, res) {
  res.json(lessonService.listCategories());
}

function listLessons(req, res) {
  const category = typeof req.query.category === "string" && req.query.category.trim()
    ? req.query.category.trim()
    : undefined;

  res.json(lessonService.listLessons(category));
}

function getLesson(req, res) {
  const id = requireRouteId(req.params.id, { field: "Lesson" });
  res.json(lessonService.getLesson(id));
}

function getLessonContent(req, res) {
  const id = requireRouteId(req.params.id, { field: "Lesson" });
  const language = typeof req.query.lang === "string" ? req.query.lang : "en";
  res.json(lessonService.getLessonContent(id, language));
}

module.exports = { listCategories, listLessons, getLesson, getLessonContent };
