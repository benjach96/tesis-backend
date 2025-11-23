import { Router } from "express";
import {
  getAllConcretoPorDia,
  getAllCrecimientoMercadoPorMes,
  getAllTamanhoPromedioPorObraPorMes,
} from "../controllers/dashboard/dashboard.controller";

const router = Router();

router.post("/concreto-por-dia", getAllConcretoPorDia);
router.post("/crecimiento-mercado-por-mes", getAllCrecimientoMercadoPorMes);
router.post(
  "/tamanio-promedio-por-obra-por-mes",
  getAllTamanhoPromedioPorObraPorMes
);

export default router;
