const { Sequelize } = require("sequelize");

const connectionString = process.env.DATABASE_URL;
const useSSL = process.env.DB_SSL === "true";

const sequelize = new Sequelize(connectionString, {
  dialect: "postgres",
  logging: false,
  dialectOptions: useSSL
    ? { ssl: { require: true, rejectUnauthorized: false } }
    : {},
});

async function initDB() {
  try {
    await sequelize.authenticate();
    console.log("Database connection successful");
    await sequelize.sync();
  } catch (err) {
    console.error("DB connection error:", err.message);
    process.exit(1);
  }
}

module.exports = { sequelize, initDB };
