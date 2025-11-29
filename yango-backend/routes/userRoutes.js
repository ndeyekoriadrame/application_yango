const express = require("express");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const User = require("../models/userModel");
const upload = require("../middleware/upload");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

// 🔹 Inscription
router.post("/register", async (req, res) => {
  try {
    const { prenom, nom, telephone, adresse, email, motdepasse } = req.body;
    const userExist = await User.findOne({ email });
    if (userExist) return res.status(400).json({ message: "Utilisateur existe déjà" });

    const newUser = new User({ prenom, nom, telephone, adresse, email, motdepasse });
    await newUser.save();
    res.status(201).json({ message: "Utilisateur créé avec succès", user: newUser });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// 🔹 Connexion avec JWT
router.post("/login", async (req, res) => {
  try {
    const { motdepasse } = req.body;
    const user = await User.findOne();
    if (!user) return res.status(404).json({ message: "Aucun utilisateur trouvé" });

    const isMatch = await bcrypt.compare(motdepasse, user.motdepasse);
    if (!isMatch) return res.status(400).json({ message: "Mot de passe incorrect" });

    const token = jwt.sign(
      { id: user._id, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    res.status(200).json({ message: "Connexion réussie", user, token });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// 🔹 Récupérer profil connecté
router.get("/me", authMiddleware, async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    if (!user) return res.status(404).json({ message: "Utilisateur non trouvé" });
    res.status(200).json(user);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// 🔹 Mettre à jour profil
router.put("/me", authMiddleware, async (req, res) => {
  try {
    const { prenom, nom, telephone, adresse, email } = req.body;
    const updatedUser = await User.findByIdAndUpdate(
      req.user.id,
      { prenom, nom, telephone, adresse, email },
      { new: true }
    );
    res.status(200).json({ message: "Profil mis à jour", user: updatedUser });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// 🔹 Mettre à jour la photo
router.post("/upload-photo", authMiddleware, upload.single("photo"), async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ message: "Aucun fichier reçu" });

    // 🔹 Convertir les backslashes en forward slashes pour compatibilité
    const photoPath = req.file.path.replace(/\\/g, '/');

    const updatedUser = await User.findByIdAndUpdate(
      req.user.id,
      { photo: photoPath },
      { new: true }
    );

    res.status(200).json({ message: "Photo mise à jour", user: updatedUser });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;