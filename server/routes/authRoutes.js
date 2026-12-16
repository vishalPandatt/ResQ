
const express = require("express");
const User = require("../models/User");

const router = express.Router();

const {
    registerUser,
    loginUser
} = require("../controllers/authController");

// Register
router.post("/register", registerUser);

// Login
router.post("/login", loginUser);

module.exports = router;
