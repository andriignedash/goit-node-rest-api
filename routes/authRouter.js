const express = require("express");
const {
  register,
  login,
  logout,
  current,
  updateAvatar,
  verifyEmail,
  resendVerify,
} = require("../controllers/authController");
const authenticate = require("../middlewares/auth");
const upload = require("../middlewares/upload");

const router = express.Router();

router.post("/register", register);
router.post("/login", login);
router.post("/logout", authenticate, logout);
router.get("/current", authenticate, current);
router.patch("/avatars", authenticate, upload.single("avatar"), updateAvatar);
router.get("/verify/:verificationToken", verifyEmail);
router.post("/verify", resendVerify);

module.exports = router;
