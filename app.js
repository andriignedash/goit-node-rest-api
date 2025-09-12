const express = require("express");
const path = require("path");

const contactsRouter = require("./routes/contactsRouter");
const authRouter = require("./routes/authRouter");

const app = express();

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));
app.use("/avatars", express.static(path.join(__dirname, "public", "avatars")));

app.use("/api/contacts", contactsRouter);
app.use("/api/auth", authRouter);

app.use((req, res) => {
  res.status(404).json({ message: "Not found" });
});

app.use((err, req, res, next) => {
  const { status = 500, message = "Server error" } = err;
  res.status(status).json({ message });
});

module.exports = app;
