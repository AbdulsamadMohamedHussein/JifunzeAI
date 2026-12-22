const { requireInteger } = require("../utils/validation");

function parseProgressInput(body = {}) {
  return {
    studentId: requireInteger(body.studentId, { field: "Learner", min: 1 }),
    lessonId: requireInteger(body.lessonId, { field: "Lesson", min: 1 }),
    stars: body.stars === undefined ? 1 : requireInteger(body.stars, { field: "Stars", min: 0, max: 3 }),
    completed: body.completed === undefined ? true : Boolean(body.completed)
  };
}

module.exports = { parseProgressInput };
