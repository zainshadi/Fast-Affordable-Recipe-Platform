const express = require("express");
const router = express.Router();

const submitController = require("../controllers/submitController");
const { requireLogin } = require("../middleware/authMiddleware");

// Submit Recipe
router.get("/submit", requireLogin, submitController.showSubmitForm);
router.post("/submit", requireLogin, submitController.handleSubmit);

// My Submissions
router.get("/my-submissions", requireLogin, submitController.showMySubmissions);

module.exports = router;