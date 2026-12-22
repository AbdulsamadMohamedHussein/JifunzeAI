const studentService = require("../services/studentService");
const { parseStudentInput } = require("../validators/studentValidator");
const { requireRouteId } = require("../utils/validation");

function createStudent(req, res) {
  const student = studentService.createStudent(parseStudentInput(req.body));
  res.status(201).json(student);
}

function getStudent(req, res) {
  const id = requireRouteId(req.params.id, { field: "Learner" });
  res.json(studentService.getStudent(id));
}

function getStudentSummary(req, res) {
  const id = requireRouteId(req.params.id, { field: "Learner" });
  res.json(studentService.getStudentSummary(id));
}

function getStudentHome(req, res) {
  const id = requireRouteId(req.params.id, { field: "Learner" });
  res.json(studentService.getStudentHome(id));
}

module.exports = { createStudent, getStudent, getStudentSummary, getStudentHome };
