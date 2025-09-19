"use strict";
const { Model } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
  class User extends Model {
    static associate(models) {
      User.hasMany(models.Contact, {
        foreignKey: "owner",
        as: "contacts",
        onDelete: "CASCADE",
        onUpdate: "CASCADE",
      });
    }
  }

  User.init(
    {
      password: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      email: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
        validate: { isEmail: true },
      },
      subscription: {
        type: DataTypes.ENUM("starter", "pro", "business"),
        defaultValue: "starter",
        allowNull: false,
      },
      token: {
        type: DataTypes.STRING,
        defaultValue: null,
        allowNull: true,
      },
      avatarURL: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      verify: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: false,
      },
      verificationToken: {
        type: DataTypes.STRING,
        allowNull: true,
        defaultValue: null,
      },
    },
    {
      sequelize,
      modelName: "User",
      tableName: "Users",
    }
  );

  return User;
};
