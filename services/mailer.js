const nodemailer = require("nodemailer");

const {
  SMTP_HOST = "smtp.ukr.net",
  SMTP_PORT = 465,
  SMTP_USER,
  SMTP_PASS,
  MAIL_FROM,
} = process.env;

const transporter = nodemailer.createTransport({
  host: SMTP_HOST,
  port: Number(SMTP_PORT),
  secure: true,
  name: "app.local",
  auth: { user: SMTP_USER, pass: SMTP_PASS },
});

async function sendMail({ to, subject, text, html }) {
  const from = MAIL_FROM ? MAIL_FROM : SMTP_USER;
  return transporter.sendMail({ from, to, subject, text, html });
}

module.exports = { sendMail };
