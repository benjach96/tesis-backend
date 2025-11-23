import { Router } from "express";
import { predictConcretoHandler } from "../controllers/predict/predict.controller";

const router = Router();

router.post("/", predictConcretoHandler);

export default router;
