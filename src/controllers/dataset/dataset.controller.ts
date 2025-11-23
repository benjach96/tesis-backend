import { Request, Response } from "express";
import {
  lastDatasetUpload,
  registrarDatasetUpload,
} from "../../models/dataset/datasetUpload.model";
import { success, error } from "../../utils/response";
import {
  deleteAllDatasetItems,
  getDatasetPaginated,
  insertDatasetItems,
} from "../../models/dataset/datasetItem.model";
import {
  trainModelDataset,
  updateDatasetModelInfo,
} from "../../models/dataset/datasetTrain.model";

export const uploadDataset = async (req: Request, res: Response) => {
  try {
    const items = req.body;

    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json(error("No se enviaron datos válidos.2"));
    }
    await deleteAllDatasetItems();
    await insertDatasetItems(items);

    await registrarDatasetUpload({
      fecha_carga: new Date(),
      registros: items.length,
      archivo: "file.csv",
    });

    return res.json(success("Datos cargados correctamente"));
  } catch (err) {
    return res.status(500).json(error("Error al insertar dataset", err));
  }
};

export const listDatasetItems = async (req: Request, res: Response) => {
  try {
    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 10;

    const result = await getDatasetPaginated(page, limit);
    return res
      .status(200)
      .json(success("Datos obtenidos correctamente", result.data));
  } catch (err) {
    return res.status(500).json(error("Error interno del servidor", err));
  }
};

export const trainModel = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id || 0);
    const result = await trainModelDataset();
    await updateDatasetModelInfo({
      id,
      r2: result.r2 * 100,
      mae: result.mae,
      rmse: result.rmse,
      fechaEntrenamiento: new Date(),
    });
    return res
      .status(200)
      .json(success("Modelo entrenado correctamente", result));
  } catch (err) {
    return res.status(500).json(error("Error al entrenar el modelo", err));
  }
};

export const lastDataset = async (req: Request, res: Response) => {
  try {
    const result = await lastDatasetUpload();
    return res
      .status(200)
      .json(success("Última carga de dataset obtenida correctamente", result));
  } catch (err) {
    return res
      .status(500)
      .json(error("Error al obtener la última carga de dataset", err));
  }
};
