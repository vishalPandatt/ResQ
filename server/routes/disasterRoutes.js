
const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/roleMiddleware");

const {
    createDisaster,
    getAllDisasters,
    getDisasterById,
    updateDisaster,
    deleteDisaster
} = require("../controllers/disasterController");

// Get all disasters (Public)
router.get("/", getAllDisasters);

// Get single disaster by ID (Public)
router.get("/:id", getDisasterById);

// Update disaster (Admin only)
// Delete disaster (Admin only)
router.delete(
    "/:id",
    protect,
    authorizeRoles("admin"),
    deleteDisaster
);

module.exports = router;
