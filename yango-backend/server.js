const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const connectDB = require("./config/db");
const userRoutes = require("./routes/userRoutes");
const initUser = require("./init/initUser");
const historyRoutes = require("./routes/historyRoutes");

dotenv.config();

// Vérifier l'URI
console.log("🔹 MONGO_URI =", process.env.MONGO_URI);

connectDB();

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/users", userRoutes);

// Initialisation de l'utilisateur
initUser();

app.use("/uploads", express.static("uploads"));

app.use("/api/history", historyRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, "0.0.0.0", () => console.log(`🚀 Serveur démarré sur le port ${PORT}`));
