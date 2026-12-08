import "dotenv/config";
import express from "express";
import cors from "cors";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import { connectDB } from "./config/db.js";
import inquiryRoutes from "./routes/inquiryRoutes.js";

const app = express();
app.disable("x-powered-by");
app.use(helmet());
app.use(cors({
  origin: process.env.CLIENT_URL
    ? process.env.CLIENT_URL.split(",").map(value => value.trim())
    : "http://localhost:5173",
  methods: ["GET", "POST"],
  allowedHeaders: ["Content-Type"]
}));
app.use(express.json({ limit: "20kb" }));
app.use("/api", rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 30,
  standardHeaders: "draft-7",
  legacyHeaders: false
}));

app.get("/api/health", (_req, res) => {
  res.json({ success: true, message: "Cynbit Project Discovery API is running." });
});
app.use("/api/inquiries", inquiryRoutes);
app.use((req, res) => res.status(404).json({ success: false, message: "Route not found." }));
app.use((error, _req, res, _next) => {
  console.error(error);
  if (error.name === "ValidationError") {
    return res.status(400).json({ success: false, message: "Database validation failed." });
  }
  return res.status(500).json({ success: false, message: "An unexpected server error occurred." });
});

const port = process.env.PORT || 5000;
connectDB()
  .then(() => app.listen(port, () => console.log(`API listening on port ${port}`)))
  .catch(error => {
    console.error("Unable to start API:", error.message);
    process.exit(1);
  });