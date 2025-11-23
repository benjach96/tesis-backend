import { Router } from "express";
import {
  registrarStockMaterial,
  lastStockMaterial,
} from "../controllers/stock_material/stockMaterial.controller";

const router = Router();

router.post("/", registrarStockMaterial);
router.get("/last", lastStockMaterial);

export default router;
