import { Router } from "express";

import {
  lastCapacidadAlmacenamiento,
  registrarCapacidadAlmacenamiento,
} from "../controllers/capacidad_almacenamiento/capacidadAlmacenamiento.controller";

const router = Router();

router.post("/", registrarCapacidadAlmacenamiento);
router.get("/last", lastCapacidadAlmacenamiento);

export default router;
