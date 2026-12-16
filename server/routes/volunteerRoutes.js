
const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/roleMiddleware");

// Volunteer dashboard
router.get(
    "/dashboard",
    protect,
    authorizeRoles("volunteer"),
    (req, res) => {
        res.status(200).json({
            success: true,
            message: "Welcome to the ResQ Volunteer Dashboard",
            volunteerId: req.user.id,
            role: req.user.role
        });
    }
);

module.exports = router;