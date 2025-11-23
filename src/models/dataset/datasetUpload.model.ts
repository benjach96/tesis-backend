import { getConnection } from "../../config/db";

export interface IDatasetUploadRegister {
  fecha_carga: Date;
  registros: number;
  archivo: string;
}

export interface IDatasetUploadUpdate {
  r2: number;
  mae: number;
  rmse: number;
  fechaEntrenamiento: Date;
  id: number;
}

export interface IDatasetUpload extends IDatasetUploadRegister {
  r2: number;
  mae: number;
  rmse: number;
  entrenado: number;
}

export const registrarDatasetUpload = async (
  datasetUpload: IDatasetUploadRegister
) => {
  const conn = await getConnection();
  const sql = `
    INSERT INTO dataset_upload (fecha_carga,registros, archivo)
    VALUES (?, ?, ?)
  `;
  const values = [
    datasetUpload.fecha_carga,
    datasetUpload.registros,
    datasetUpload.archivo,
  ];

  await conn.query(sql, values);
};

export const lastDatasetUpload = async (): Promise<IDatasetUpload | null> => {
  const conn = await getConnection();
  const sql = `
    SELECT * FROM dataset_upload
    ORDER BY id DESC
    LIMIT 1
  `;

  const [rows] = await conn.query(sql);
  const results = rows as IDatasetUpload[];

  if (results.length > 0) {
    return results[0];
  } else {
    return null;
  }
};
