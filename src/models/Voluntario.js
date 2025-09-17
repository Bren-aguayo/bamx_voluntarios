const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const Voluntario = sequelize.define("Voluntario", {
  nombre: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  correo: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
    validate: {
      isEmail: true,
    },
  },
  telefono: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  disponibilidad: {
    type: DataTypes.STRING,
    allowNull: false,
  },
});

module.exports = Voluntario;
