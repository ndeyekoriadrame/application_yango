const mongoose = require("mongoose");
const bcrypt = require("bcrypt");

const userSchema = new mongoose.Schema({
  prenom: { type: String, required: true },
  nom: { type: String, required: true },
  telephone: { type: String, required: true, unique: true },
  adresse: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  motdepasse: { type: String, required: true },
  photo: { type: String, default: "uploads/default.jpg" }, 
});

// Hachage du mot de passe avant sauvegarde
userSchema.pre("save", async function (next) {
  if (!this.isModified("motdepasse")) return next();
  const salt = await bcrypt.genSalt(10);
  this.motdepasse = await bcrypt.hash(this.motdepasse, salt);
  next();
});

module.exports = mongoose.model("User", userSchema);
