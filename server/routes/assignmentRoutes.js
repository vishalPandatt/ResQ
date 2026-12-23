
const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/roleMiddleware");

const {
  createAssignment,
  getAllAssignments,
  getMyAssignments,
  updateAssignmentStatus,
} = require("../controllers/assignmentController");

// ADMIN ROUTES

// Create assignment
router.post(
  "/",
  protect,
  authorizeRoles("admin"),
  createAssignment
);

// Get all assignments
router.get(
  "/",
  protect,
  authorizeRoles("admin"),
  getAllAssignments
);

// VOLUNTEER ROUTES

// Get logged-in volunteer's assignments
router.get(
  "/my-assignments",
  protect,
  authorizeRoles("volunteer"),
  getMyAssignments
);

// ADMIN + VOLUNTEER ROUTE

// Update assignment status
router.patch(
  "/:id/status",
  protect,
  authorizeRoles("admin", "volunteer"),
  updateAssignmentStatus
);

module.exports = router;
