import express from "express";
import { getPharmacyDetails } from "../controllers/pharmacyController.js";

const router = express.Router();

router.get("/pharmacy-details/:placeId", getPharmacyDetails);

export default router;