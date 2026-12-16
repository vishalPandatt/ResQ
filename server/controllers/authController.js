
const User = require("../models/User");
const generateToken = require("../utils/generateToken");


    const registerUser = async (req, res) => {
        try {
            const { name, email, password } = req.body;

            if (!name || !email || !password) {
                return res.status(400).json({
                    success: false,
                    message: "All fields are required"
                });
            }

            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if (!emailRegex.test(email)) {
                return res.status(400).json({
                    success: false,
                    message: "Invalid email format"
                });
            }

            if (password.length < 6) {
                return res.status(400).json({
                    success: false,
                    message: "Password must be at least 6 characters"
                });
            }

            const existingUser = await User.findOne({
                email: email.toLowerCase().trim()
            });

            if (existingUser) {
                return res.status(409).json({
                    success: false,
                    message: "Email already registered"
                });
            }

            const user = await User.create({
                name,
                email,
                password
            });

            return res.status(201).json({
                success: true,
                message: "User registered successfully",
                user: {
                    id: user._id,
                    name: user.name,
                    email: user.email,
                    role: user.role
                }
            });

        } catch (error) {
            console.error("Registration error:", error);

            if (error.code === 11000) {
                return res.status(409).json({
                    success: false,
                    message: "Email already registered"
                });
            }

            return res.status(500).json({
                success: false,
                message: "Internal server error"
            });
        }
    };



    // Login user
    const loginUser = async (req, res) => {
        try {
            const { email, password } = req.body;

            // Validate fields
            if (!email || !password) {
                return res.status(400).json({
                    success: false,
                    message: "Email and password are required"
                });
            }

            // Find user and explicitly include password
            const user = await User.findOne({
                email: email.toLowerCase().trim()
            }).select("+password");

            // Check user existence
            if (!user) {
                return res.status(401).json({
                    success: false,
                    message: "Invalid email or password"
                });
            }

            // Compare password
            const isPasswordMatch = await user.comparePassword(password);

            if (!isPasswordMatch) {
                return res.status(401).json({
                    success: false,
                    message: "Invalid email or password"
                });
            }

            // Generate JWT
            const token = generateToken(user._id);

            return res.status(200).json({
                success: true,
                message: "Login successful",
                token,
                user: {
                    id: user._id,
                    name: user.name,
                    email: user.email,
                    role: user.role
                }
            });

        } catch (error) {
            console.error("Login error:", error);

            return res.status(500).json({
                success: false,
                message: "Internal server error"
            });
        }
    };

    module.exports = { registerUser, loginUser };