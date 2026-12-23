const router = require("express").Router();

const attemptController = require("../controllers/attemptController");
const aiController = require("../controllers/aiController");
const healthController = require("../controllers/healthController");
const lessonController = require("../controllers/lessonController");
const parentController = require("../controllers/parentController");
const studentController = require("../controllers/studentController");
const progressController = require("../controllers/progressController");

router.get("/health", healthController.getHealth);

router.get("/categories", lessonController.listCategories);
router.get("/lessons", lessonController.listLessons);
router.get("/lessons/:id", lessonController.getLesson);
router.get("/lessons/:id/content", lessonController.getLessonContent);

router.post("/students", studentController.createStudent);
router.get("/students/:id", studentController.getStudent);
router.get("/students/:id/home", studentController.getStudentHome);
router.get("/students/:id/summary", studentController.getStudentSummary);
router.get("/students/:id/achievements", studentController.getStudentAchievements);

router.post("/progress", progressController.recordProgress);
router.get("/progress/:studentId", progressController.listProgress);

router.post("/attempts", attemptController.recordAttempt);

// Optional online teacher. Off unless a parent enabled it for that child and
// OPENAI_API_KEY exists in backend/.env; otherwise the scripted teacher is used.
router.post("/ai/suggest", aiController.suggest);

// Parent area: the PIN is hashed with scrypt and every data route needs the
// short-lived session token returned by /parents/unlock.
router.get("/parents/status", parentController.getStatus);
router.post("/parents/pin", parentController.setPin);
router.put("/parents/pin", parentController.changePin);
router.post("/parents/unlock", parentController.unlock);
router.post("/parents/lock", parentController.lock);
router.get("/parents/overview", parentController.getOverview);
router.put("/parents/settings/:studentId", parentController.updateSettings);

module.exports = router;
