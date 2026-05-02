import express from "express";
import { getMedicineSuggestions } from "../controllers/medibotController.js";

const router = express.Router();

router.post("/medibot", getMedicineSuggestions);

export default router;