
const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");
const { getMyProfile } = require("../controllers/userController");


router.get("/profile", protect, getMyProfile);

module.exports = router;
