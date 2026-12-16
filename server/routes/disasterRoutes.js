
const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/roleMiddleware");

const {
    createDisaster,
    getAllDisasters
} = require("../controllers/disasterController");

// Get all disasters (Public)
router.get("/", getAllDisasters);

// Create disaster (Admin only)
router.post(
    "/",
    protect,
    authorizeRoles("admin"),
    createDisaster
);

module.exports = router;
