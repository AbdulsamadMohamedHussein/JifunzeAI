const router = require("express").Router();

const attemptController = require("../controllers/attemptController");
const healthController = require("../controllers/healthController");
const lessonController = require("../controllers/lessonController");
const studentController = require("../controllers/studentController");
const progressController = require("../controllers/progressController");

router.get("/health", healthController.getHealth);

router.get("/categories", lessonController.listCategories);
router.get("/lessons", lessonController.listLessons);
router.get("/lessons/:id", lessonController.getLesson);

router.post("/students", studentController.createStudent);
router.get("/students/:id", studentController.getStudent);
router.get("/students/:id/home", studentController.getStudentHome);
router.get("/students/:id/summary", studentController.getStudentSummary);

router.post("/progress", progressController.recordProgress);
router.get("/progress/:studentId", progressController.listProgress);

router.post("/attempts", attemptController.recordAttempt);

module.exports = router;
