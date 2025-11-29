const User = require("../models/userModel");

const initUser = async () => {
  try {
    const existingUser = await User.findOne({ email: "yango@test.com" });
    if (existingUser) return console.log("Utilisateur déjà initialisé");

    const user = new User({
      prenom: "Koria",
      nom: "Dramé",
      telephone: "770000000",
      adresse: "Dakar, Sénégal",
      email: "yango@test.com",
      motdepasse: "1234",
      photo: "uploads/default.jpg"
    });

    await user.save();
    console.log("✅ Utilisateur initialisé dans la base de données");
  } catch (error) {
    console.error("❌ Erreur lors de l'initialisation de l'utilisateur:", error.message);
  }
};

module.exports = initUser;
