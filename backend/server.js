import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./config/db.js";
import searchRoutes from "./routes/searchRoutes.js";
import medibotRoutes from "./routes/medibotRoutes.js";
import pharmacyRoutes from "./routes/pharmacyRoutes.js";
import medicineRoutes from "./routes/medicineRoutes.js";
import inventoryRoutes from "./routes/inventoryRoutes.js";
import ownerRoutes from "./routes/ownerRoutes.js";

dotenv.config();
connectDB();

const app = express();

app.use(express.json());
app.use(
  cors({
    origin: [
      "http://localhost:5173",
      "https://medi-map-frontend.vercel.app"
    ],
    credentials: true
  })
);
app.use(cors());

app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "MediMap Backend Running",
  });
});

app.use("/api/owners", ownerRoutes);
app.use("/api/inventory", inventoryRoutes);
app.use("/api/medicines", medicineRoutes);
app.use("/api", searchRoutes);
app.use("/api", medibotRoutes);
app.use("/api", pharmacyRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
