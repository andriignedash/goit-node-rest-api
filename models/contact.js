const { DataTypes } = require("sequelize");
const { sequelize } = require("../db");

const Contact = sequelize.define(
  "contact",
  {
    name: { type: DataTypes.STRING, allowNull: false },
    email: { type: DataTypes.STRING, allowNull: false },
    phone: { type: DataTypes.STRING, allowNull: false },
    favorite: { type: DataTypes.BOOLEAN, defaultValue: false },
  },
  {
    tableName: "contacts",
    timestamps: false,
  }
);

module.exports = Contact;
