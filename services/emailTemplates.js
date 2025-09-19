const { BASE_URL = "http://localhost:3000" } = process.env;

function verificationEmailTemplate({ token }) {
  const url = `${BASE_URL}/api/auth/verify/${token}`;
  return {
    subject: "Підтвердження email",
    text: `Підтвердіть email: ${url}`,
    html: `<p>Підтвердіть email: <a href="${url}">${url}</a></p>`,
  };
}

module.exports = { verificationEmailTemplate };
