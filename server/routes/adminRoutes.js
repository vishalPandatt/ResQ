const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/roleMiddleware");

const {
    getAllUsers,
    updateUserRole,
    getAllVolunteers
} = require("../controllers/userController");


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

// Update user role (Admin only)
router.patch(
    "/users/:userId/role",
    protect,
    authorizeRoles("admin"),
    updateUserRole
);

// Get all volunteers (Admin only)
router.get(
    "/volunteers",
    protect,
    authorizeRoles("admin"),
    getAllVolunteers
);

module.exports = router;
