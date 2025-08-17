import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import mongoose from "mongoose";
import textRoutes from "./src/routes/textRoutes.js";


dotenv.config();
console.log("MONGO_URI:", process.env.MONGO_URI);

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB Connected"))
  .catch((err) => console.error("❌ MongoDB Connection Error:", err));

// Mount routes
app.use("/api/texts", textRoutes);

// Health check route
app.get("/health", (req, res) => {
  res.json({ status: "ok", message: "Server is running!" });
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
