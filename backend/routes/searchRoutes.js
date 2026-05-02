import express from "express";
import { searchPharmacies, medicineSuggestions, searchMultipleMedicines} from "../controllers/searchController.js";
const router = express.Router();

router.post("/search-medicine", searchPharmacies);
router.post("/search-multi", searchMultipleMedicines);
router.get("/suggestions", medicineSuggestions);
export default router;
