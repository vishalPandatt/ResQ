const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/roleMiddleware");

const { getAllUsers } = require("../controllers/userController");

// Admin dashboard
router.get(
    "/dashboard",
    protect,
    authorizeRoles("admin"),
    (req, res) => {
        res.status(200).json({
            success: true,
            message: "Welcome to the ResQ Admin Dashboard"
        });
    }
);

// Get all users (Admin only)
router.get(
    "/users",
    protect,
    authorizeRoles("admin"),
    getAllUsers
);

module.exports = router;
