import express from "express";
import clientRoutes from "./routes/ClientRoutes";
import mongoose from "mongoose";

const app = express();

const MONGO_URI = process.env.MONGO_URI || "mongodb://localhost:27017/dbApiNebula";
mongoose.connect(MONGO_URI)
  .then(() => console.log("Conectado a MongoDB"))
  .catch(err => console.error("Error conectando a MongoDB:", err));

app.use(express.json());

app.use("/api/clients", clientRoutes);

app.get("/health", (_req, res) => {
  res.json({ status: "ok" });
});

export default app;