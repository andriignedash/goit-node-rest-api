"use strict";
require("dotenv").config();
const { Sequelize } = require("sequelize");

const sequelize = new Sequelize(process.env.DATABASE_URL, {
  dialect: "postgres",
  logging: false,
  dialectOptions:
    process.env.DB_SSL === "true"
      ? { ssl: { require: true, rejectUnauthorized: false } }
      : {},
});

const db = {};
db.User = require("./user")(sequelize, Sequelize.DataTypes);
db.Contact = require("./contact")(sequelize, Sequelize.DataTypes);

Object.keys(db).forEach((name) => {
  if (typeof db[name].associate === "function") db[name].associate(db);
});

db.sequelize = sequelize;
db.Sequelize = Sequelize;

module.exports = db;
