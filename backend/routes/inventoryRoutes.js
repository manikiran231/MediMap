import express from "express";
import { authMiddleware } from "../middleware/authMiddleware.js";

import {
  updateInventory,
  getOwnerInventory,
  bulkUploadInventory
} from "../controllers/inventoryController.js";

const router = express.Router();

// Protected routes for pharmacy owners
router.post("/update", authMiddleware, updateInventory);

router.get("/owner", authMiddleware, getOwnerInventory);

router.post("/bulk-upload", authMiddleware, bulkUploadInventory);

export default router;