const express = require("express");
const { signup, login, verifyOTP } = require("../controllers/User/userController");

const router = express.Router();

router.post("/signup", signup);
router.post("/verify-otp", verifyOTP);
router.post("/login", login);

module.exports = router;