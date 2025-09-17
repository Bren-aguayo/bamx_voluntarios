const express = require("express");
const router = express.Router();
const Voluntario = require("../models/Voluntario");

// Crear voluntario
router.post("/", async (req, res) => {
  try {
    const voluntario = await Voluntario.create(req.body);
    res.status(201).json(voluntario);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Obtener todos los voluntarios
router.get("/", async (req, res) => {
  try {
    const voluntarios = await Voluntario.findAll();
    res.json(voluntarios);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Obtener voluntario por id
router.get("/:id", async (req, res) => {
  try {
    const voluntario = await Voluntario.findByPk(req.params.id);
    if (!voluntario) return res.status(404).json({ error: "No encontrado" });
    res.json(voluntario);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Actualizar voluntario
router.put("/:id", async (req, res) => {
  try {
    const voluntario = await Voluntario.findByPk(req.params.id);
    if (!voluntario) return res.status(404).json({ error: "No encontrado" });
    await voluntario.update(req.body);
    res.json(voluntario);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Eliminar voluntario
router.delete("/:id", async (req, res) => {
  try {
    const voluntario = await Voluntario.findByPk(req.params.id);
    if (!voluntario) return res.status(404).json({ error: "No encontrado" });
    await voluntario.destroy();
    res.json({ message: "Voluntario eliminado" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
