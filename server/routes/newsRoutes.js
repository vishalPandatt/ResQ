
const express = require("express");
const router = express.Router();

const { getDisasterNews } = require("../controllers/newsController");

router.get("/", getDisasterNews);

module.exports = router;
