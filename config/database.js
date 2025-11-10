const { Sequelize } = require('sequelize');

const sequelize = new Sequelize('utswebservice', 'root', '', {
  host: 'localhost',
  dialect: 'mysql'
});

module.exports = sequelize;
