"use strict";

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.addColumn("contacts", "owner", {
      type: Sequelize.INTEGER,
      allowNull: true,
      references: { model: "Users", key: "id" },
      onUpdate: "CASCADE",
      onDelete: "CASCADE",
    });

    await queryInterface.addIndex("contacts", ["owner"]);
  },

  async down(queryInterface) {
    await queryInterface.removeIndex("contacts", ["owner"]);
    await queryInterface.removeColumn("contacts", "owner");
  },
};
