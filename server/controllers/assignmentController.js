
const Assignment = require("../models/Assignment");
const Disaster = require("../models/Disaster");
const User = require("../models/User");

// @desc    Assign volunteer to a disaster
// @route   POST /api/assignments
// @access  Admin
const createAssignment = async (req, res) => {
  try {
    const { disasterId, volunteerId, notes } = req.body;

    if (!disasterId || !volunteerId) {
      return res.status(400).json({
        success: false,
        message: "Disaster and volunteer are required.",
      });
    }

    const disaster = await Disaster.findById(disasterId);

    if (!disaster) {
      return res.status(404).json({
        success: false,
        message: "Disaster not found.",
      });
    }

    if (disaster.status !== "active") {
      return res.status(400).json({
        success: false,
        message: "Volunteers can only be assigned to active disasters.",
      });
    }

    const volunteer = await User.findById(volunteerId);

    if (!volunteer || volunteer.role !== "volunteer") {
      return res.status(404).json({
        success: false,
        message: "Valid volunteer not found.",
      });
    }

    const existingAssignment = await Assignment.findOne({
      disaster: disasterId,
      volunteer: volunteerId,
      status: { $ne: "completed" },
    });

    if (existingAssignment) {
      return res.status(409).json({
        success: false,
        message: "This volunteer is already assigned to this disaster.",
      });
    }

    const assignment = await Assignment.create({
      disaster: disasterId,
      volunteer: volunteerId,
      assignedBy: req.user.id,
      notes: notes || "",
    });

    res.status(201).json({
      success: true,
      message: "Volunteer assigned successfully.",
      assignment,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Get all assignments
// @route   GET /api/assignments
// @access  Admin
const getAllAssignments = async (req, res) => {
  try {
    const assignments = await Assignment.find()
      .populate("disaster", "title type severity location status")
      .populate("volunteer", "name email")
      .populate("assignedBy", "name email")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      totalAssignments: assignments.length,
      assignments,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Get logged-in volunteer's assignments
// @route   GET /api/assignments/my-assignments
// @access  Volunteer
const getMyAssignments = async (req, res) => {
  try {
    const assignments = await Assignment.find({
      volunteer: req.user.id,
    })
      .populate("disaster", "title type severity location status")
      .populate("assignedBy", "name email")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      totalAssignments: assignments.length,
      assignments,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Update assignment status
// @route   PATCH /api/assignments/:id/status
// @access  Admin and Volunteer
const updateAssignmentStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const isAdmin = req.user.role === "admin";

    // Admin can set all three statuses.
    // Volunteer can only start or complete their own assignment.
    const allowedStatuses = isAdmin
      ? ["assigned", "in-progress", "completed"]
      : ["in-progress", "completed"];

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid assignment status.",
      });
    }

    const assignment = await Assignment.findById(req.params.id);

    if (!assignment) {
      return res.status(404).json({
        success: false,
        message: "Assignment not found.",
      });
    }

    // Volunteers can update only their own assignments.
    const loggedInUserId = (
  req.user.id || req.user._id
).toString();

const assignedVolunteerId = assignment.volunteer.toString();

if (!isAdmin && assignedVolunteerId !== loggedInUserId) {
  return res.status(403).json({
    success: false,
    message: "You are not authorized to update this assignment.",
  });
}

    // Volunteers cannot change a completed assignment.
    if (!isAdmin && assignment.status === "completed") {
      return res.status(400).json({
        success: false,
        message: "This assignment is already completed.",
      });
    }

    assignment.status = status;

    assignment.completedAt =
      status === "completed" ? new Date() : null;

    await assignment.save();

    res.status(200).json({
      success: true,
      message: "Assignment status updated successfully.",
      assignment,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  createAssignment,
  getAllAssignments,
  getMyAssignments,
  updateAssignmentStatus,
};
