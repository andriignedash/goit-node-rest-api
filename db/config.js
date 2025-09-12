require("dotenv").config();

const common = {
  dialect: "postgres",
  logging: false,
  dialectOptions:
    process.env.DB_SSL === "true"
      ? { ssl: { require: true, rejectUnauthorized: false } }
      : {},
};

module.exports = {
  development: {
    ...common,
    url: process.env.DATABASE_URL,
  },
  test: {
    ...common,
    url: process.env.DATABASE_URL,
  },
  production: {
    ...common,
    url: process.env.DATABASE_URL,
  },
};
