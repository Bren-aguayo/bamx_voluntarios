const { Sequelize } = require("sequelize");

const sequelize = new Sequelize({
  dialect: "sqlite",
  storage: "./src/database/bamx.sqlite", // aquí se guardará tu DB local
});

module.exports = sequelize;
