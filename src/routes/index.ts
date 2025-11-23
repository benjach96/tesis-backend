import { Router } from "express";
import datasetRoutes from "./dataset.routes";
import predictRoutes from "./predict.routes";
import ratioMaterialesRoutes from "./ratioMateriales.routes";
import capacidadAlmacenamiento from "./capacidadAlmacenamiento.routes";
import stockMaterialRoutes from "./stockMaterial.routes";
import dashboardRoutes from "./dashboard.routes";

const router = Router();

router.use("/dataset", datasetRoutes);
router.use("/predict", predictRoutes);
router.use("/ratio-materiales", ratioMaterialesRoutes);
router.use("/capacidad-almacenamiento", capacidadAlmacenamiento);
router.use("/stock-material", stockMaterialRoutes);
router.use("/dashboard", dashboardRoutes);

export default router;
