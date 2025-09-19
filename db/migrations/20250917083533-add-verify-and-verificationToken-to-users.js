'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.addColumn('Users', 'verify', {
      type: Sequelize.BOOLEAN,
      allowNull: false,
      defaultValue: false
    });
    await queryInterface.addColumn('Users', 'verificationToken', {
      type: Sequelize.STRING,
      allowNull: true,
      defaultValue: null
    });
    await queryInterface.addIndex('Users', ['verificationToken'], {
      name: 'users_verification_token_idx'
    });
  },

  async down(queryInterface) {
    await queryInterface.removeIndex('Users', 'users_verification_token_idx');
    await queryInterface.removeColumn('Users', 'verificationToken');
    await queryInterface.removeColumn('Users', 'verify');
  }
};
