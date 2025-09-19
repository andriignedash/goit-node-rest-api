const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const gravatar = require("gravatar");
const path = require("path");
const fs = require("fs/promises");
const { randomUUID } = require("crypto");
const { User } = require("../db/models");
const { sendMail } = require("../services/mailer");
const { verificationEmailTemplate } = require("../services/emailTemplates");
const { registerSchema, loginSchema } = require("../schemas/authSchemas");

const JWT_SECRET = process.env.JWT_SECRET || "supersecret";
const JWT_EXPIRES = process.env.JWT_EXPIRES || "1d";

const register = async (req, res, next) => {
  try {
    const { error, value } = registerSchema.validate(req.body);
    if (error) return res.status(400).json({ message: error.message });
    const { email, password } = value;
    const existingUser = await User.findOne({ where: { email } });
    if (existingUser) return res.status(409).json({ message: "Email in use" });
    const hashPassword = await bcrypt.hash(password, 10);
    const avatarURL = gravatar.url(email, { s: "250", d: "mp", r: "g" }, true);
    const verificationToken = randomUUID();
    const newUser = await User.create({
      email,
      password: hashPassword,
      avatarURL,
      verify: false,
      verificationToken,
    });
    const { subject, text, html } = verificationEmailTemplate({
      token: verificationToken,
    });
    await sendMail({ to: email, subject, text, html });
    res.status(201).json({
      user: {
        email: newUser.email,
        subscription: newUser.subscription,
        avatarURL: newUser.avatarURL,
      },
    });
  } catch (err) {
    next(err);
  }
};

const login = async (req, res, next) => {
  try {
    const { error, value } = loginSchema.validate(req.body);
    if (error) return res.status(400).json({ message: error.message });
    const { email, password } = value;
    const user = await User.findOne({ where: { email } });
    if (!user)
      return res.status(401).json({ message: "Email or password is wrong" });
    if (!user.verify)
      return res.status(401).json({ message: "Email not verified" });
    const passwordMatch = await bcrypt.compare(password, user.password);
    if (!passwordMatch)
      return res.status(401).json({ message: "Email or password is wrong" });
    const payload = { id: user.id };
    const token = jwt.sign(payload, JWT_SECRET, { expiresIn: JWT_EXPIRES });
    await user.update({ token });
    res.json({
      token,
      user: {
        email: user.email,
        subscription: user.subscription,
        avatarURL: user.avatarURL,
      },
    });
  } catch (err) {
    next(err);
  }
};

const logout = async (req, res, next) => {
  try {
    const user = req.user;
    if (!user) return res.status(401).json({ message: "Not authorized" });
    await user.update({ token: null });
    res.status(204).send();
  } catch (err) {
    next(err);
  }
};

const current = async (req, res, next) => {
  try {
    const user = req.user;
    if (!user) return res.status(401).json({ message: "Not authorized" });
    res.json({
      email: user.email,
      subscription: user.subscription,
      avatarURL: user.avatarURL,
    });
  } catch (err) {
    next(err);
  }
};

const updateAvatar = async (req, res, next) => {
  try {
    const user = req.user;
    if (!user) return res.status(401).json({ message: "Not authorized" });
    if (!req.file)
      return res.status(400).json({ message: "Avatar file is required" });
    const avatarsDir = path.join(__dirname, "..", "public", "avatars");
    const ext = path.extname(req.file.originalname).toLowerCase();
    const fileName = `${user.id}_${Date.now()}${ext}`;
    const destPath = path.join(avatarsDir, fileName);
    await fs.rename(req.file.path, destPath);
    const avatarURL = `/avatars/${fileName}`;
    await user.update({ avatarURL });
    res.json({ avatarURL });
  } catch (err) {
    try {
      if (req.file?.path) await fs.unlink(req.file.path);
    } catch {}
    next(err);
  }
};

const verifyEmail = async (req, res, next) => {
  try {
    const { verificationToken } = req.params;
    const user = await User.findOne({ where: { verificationToken } });
    if (!user) return res.status(404).json({ message: "User not found" });
    user.verify = true;
    user.verificationToken = null;
    await user.save();
    return res.status(200).json({ message: "Verification successful" });
  } catch (error) {
    next(error);
  }
};

const resendVerify = async (req, res, next) => {
  try {
    const { email } = req.body || {};
    if (!email)
      return res.status(400).json({ message: "missing required field email" });
    const user = await User.findOne({ where: { email } });
    if (!user) return res.status(404).json({ message: "User not found" });
    if (user.verify)
      return res
        .status(400)
        .json({ message: "Verification has already been passed" });
    if (!user.verificationToken) {
      user.verificationToken = randomUUID();
      await user.save();
    }
    const { subject, text, html } = verificationEmailTemplate({
      token: user.verificationToken,
    });
    await sendMail({ to: email, subject, text, html });
    return res.status(200).json({ message: "Verification email sent" });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  register,
  login,
  logout,
  current,
  updateAvatar,
  verifyEmail,
  resendVerify,
};
