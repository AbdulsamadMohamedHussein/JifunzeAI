const parentService = require("../services/parentService");
const { parseSettings } = require("../validators/parentValidator");
const { requireRouteId } = require("../utils/validation");

function getStatus(req, res) {
  res.json(parentService.getStatus());
}

function setPin(req, res) {
  res.status(201).json(parentService.setPin(req.body?.pin));
}

function changePin(req, res) {
  res.json(parentService.changePin(req.body?.currentPin, req.body?.pin));
}

function unlock(req, res) {
  res.json(parentService.unlock(req.body?.pin));
}

function lock(req, res) {
  res.json(parentService.revokeSession(req.header("x-parent-token")));
}

function requireParent(req) {
  parentService.requireSession(req.header("x-parent-token"));
}

function getOverview(req, res) {
  requireParent(req);
  res.json(parentService.getOverview());
}

function updateSettings(req, res) {
  requireParent(req);
  const studentId = requireRouteId(req.params.studentId, { field: "Learner" });
  res.json(parentService.updateSettings(studentId, parseSettings(req.body)));
}

module.exports = { getStatus, setPin, changePin, unlock, lock, getOverview, updateSettings };
