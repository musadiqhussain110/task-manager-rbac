const express = require("express");
const router = express.Router();
const taskController = require("../controllers/taskController");
const { protect } = require("../middleware/authMiddleware"); // <- only once!
const { authorize } = require("../middleware/authorize");

// Create task → only admin or user
router.post("/", protect, authorize("admin", "user"), taskController.createTask);

// Get tasks → any logged-in user
router.get("/", protect, taskController.getTasks);

// Update task → only admin or project owner/member
router.put("/:id", protect, authorize("admin", "user"), taskController.updateTask);

// Delete task → only admin or project owner
router.delete("/:id", protect, authorize("admin", "user"), taskController.deleteTask);

module.exports = router;
