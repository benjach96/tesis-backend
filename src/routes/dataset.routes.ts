import { Router } from "express";
import {
  lastDataset,
  listDatasetItems,
  trainModel,
  uploadDataset,
} from "../controllers/dataset/dataset.controller";

const router = Router();

router.post("/upload", uploadDataset);
router.get("/train/:id", trainModel);
router.get("/last-dataset", lastDataset);
router.get("/", listDatasetItems);

export default router;
