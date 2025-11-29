const express = require("express");
const router = express.Router();
const History = require("../models/History");
const verifyToken = require("../middleware/authMiddleware");

// 🟢 Enregistrer une recherche
router.post("/", verifyToken, async (req, res) => {
  try {
    const { destination, duration } = req.body;
    const userId = req.user.id;

    await History.create({ userId, destination, duration });

    // 🔹 Retourne tout l'historique, trié du plus récent au plus ancien
    const histories = await History.find({ userId }).sort({ createdAt: -1 });

    res.json(histories);
  } catch (err) {
    res.status(500).json({ message: "Erreur serveur", error: err.message });
  }
});

// 🟣 Récupérer tout l'historique
router.get("/", verifyToken, async (req, res) => {
  try {
    const userId = req.user.id;

    const histories = await History.find({ userId }).sort({ createdAt: -1 });

    res.json(histories);
  } catch (err) {
    res.status(500).json({ message: "Erreur serveur", error: err.message });
  }
});

// Route DELETE pour supprimer un élément d'historique
router.delete("/:id", verifyToken, async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user.id; // depuis le token JWT

    const deleted = await History.findOneAndDelete({ 
      _id: id, 
      userId: userId 
    });

    if (!deleted) {
      return res.status(404).json({ message: "Élément non trouvé" });
    }

    res.json({ message: "Supprimé avec succès" });
  } catch (error) {
    res.status(500).json({ message: "Erreur serveur" });
  }
});

module.exports = router;
