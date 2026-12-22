const progressService = require("../services/progressService");
const { parseProgressInput } = require("../validators/progressValidator");
const { requireRouteId } = require("../utils/validation");

function recordProgress(req, res) {
  const progress = progressService.recordProgress(parseProgressInput(req.body));
  res.status(201).json(progress);
}

function listProgress(req, res) {
  const studentId = requireRouteId(req.params.studentId, { field: "Learner" });
  res.json(progressService.listProgress(studentId));
}

module.exports = { recordProgress, listProgress };
