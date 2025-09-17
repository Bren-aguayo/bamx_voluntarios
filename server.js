const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");
const sequelize = require("./src/config/database");
const Voluntario = require("./src/models/Voluntario");
const voluntarioRoutes = require("./src/routes/voluntarios");

const app = express();
const PORT = process.env.PORT || 5001;

// Middlewares
app.use(cors());
app.use(bodyParser.json());

// Servir archivos estáticos
app.use(express.static("public"));

// Rutas de la API
app.use("/voluntarios", voluntarioRoutes);

// Sincronizar DB y arrancar servidor
sequelize.sync({ force: false })
  .then(() => {
    console.log("Base de datos conectada ✅");
    app.listen(PORT, () => {
      console.log(`Servidor corriendo en http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error("Error al conectar la base de datos:", err);
  });

