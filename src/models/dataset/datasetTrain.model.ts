import axios from "axios";
import { IDatasetUploadUpdate } from "./datasetUpload.model";
import { getConnection } from "../../config/db";

const ML_API_URL = process.env.ML_API_URL;

export const trainModelDataset = async () => {
  try {
    const response = await axios.get(`${ML_API_URL}/train`);
    return response.data;
  } catch {
    throw new Error("No se pudo entrenar el modelo");
  }
};

export const updateDatasetModelInfo = async (
  modelInfo: IDatasetUploadUpdate
) => {
  const conn = await getConnection();
  const sql = `
    UPDATE dataset_upload
    SET r2 = ?,
        mae = ?,
        rmse = ?,
        fecha_entrenamiento = ?,
        entrenado = 1
    WHERE id = ?
  `;
  const values = [
    modelInfo.r2,
    modelInfo.mae,
    modelInfo.rmse,
    modelInfo.fechaEntrenamiento,
    modelInfo.id,
  ];

  await conn.query(sql, values);
};
