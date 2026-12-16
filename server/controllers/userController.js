
const User = require("../models/User");

const getMyProfile = async (req, res) => {
    try {
        const user = await User.findById(req.user.id);

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Profile fetched successfully",
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role
            }
        });

    } catch (error) {
        console.error("Profile error:", error);

        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};


const getAllUsers = async (req, res) => {
    try {
        const users = await User.find()
            .select("-password")
            .sort({ createdAt: -1 });

        return res.status(200).json({
            success: true,
            totalUsers: users.length,
            users
        });

    } catch (error) {
        console.error("Get all users error:", error);

        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};


const updateUserRole = async (req, res) => {
    try {
        const { userId } = req.params;
        const { role } = req.body;

        // Validate role
        const allowedRoles = ["user", "volunteer"];

        if (!allowedRoles.includes(role)) {
            return res.status(400).json({
                success: false,
                message: "Invalid role. Allowed roles: user, volunteer"
            });
        }

        // Find user
        const user = await User.findById(userId);

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        // Prevent changing admin accounts
        if (user.role === "admin") {
            return res.status(403).json({
                success: false,
                message: "Admin role cannot be changed through this API"
            });
        }

        user.role = role;
        await user.save();

        return res.status(200).json({
            success: true,
            message: `User role updated to ${role}`,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role
            }
        });

    } catch (error) {
        console.error("Update role error:", error);

        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};


const getAllVolunteers = async (req, res) => {
    try {
        const volunteers = await User.find({
            role: "volunteer"
        })
        .select("-password")
        .sort({ createdAt: -1 });

        return res.status(200).json({
            success: true,
            totalVolunteers: volunteers.length,
            volunteers
        });

    } catch (error) {
        console.error("Get volunteers error:", error);

        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};




module.exports = { getMyProfile, getAllUsers };

module.exports = {
    getMyProfile,
    getAllUsers,
    updateUserRole,
    getAllVolunteers
};