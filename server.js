const app = require("./app");
const { sequelize } = require("./db/models");

const PORT = process.env.PORT || 3000;
const SKIP_DB = process.env.SKIP_DB === "true";

const start = async () => {
  try {
    if (!SKIP_DB) {
      await sequelize.authenticate();
      console.log("Database connected");
    } else {
      console.log("Database skipped");
    }
    app.listen(PORT, () => {
      console.log(`Server running. Use our API on port: ${PORT}`);
    });
  } catch (error) {
    console.error("Failed to connect to DB:", error.message);
    process.exit(1);
  }
};

start();
