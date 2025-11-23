import { Router } from "express";
import {
  lastRatioMaterial,
  listAllRatioMateriales,
  registrarRatioMaterial,
} from "../controllers/ratiosMateriales/ratiosMateriales.controller";

const router = Router();

router.post("/", registrarRatioMaterial);
router.get("/", listAllRatioMateriales);
router.get("/last", lastRatioMaterial);

export default router;
