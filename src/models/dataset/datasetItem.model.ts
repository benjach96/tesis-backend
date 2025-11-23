import { Pool } from "mysql2/promise";
import { getConnection } from "../../config/db";
import { IDatasetDashboard } from "../../interfaces/dashboard";

export interface DatasetItem {
  id?: number;
  crecimiento_mercado: number;
  variabilidad_cemento: number;
  variabilidad_agregados: number;
  fecha: Date;
  estacion: string;
  nro_clientes: number;
  cant_proyectos_total: number;
  tamanio_prom_obra: number;
  tiempo_prom_obra: number;
  tiempo_prom_entrega: number;
  precio_promedio: number;
  adelanto_entrega_proyecto: number;
  retraso_entrega_proyecto: number;
  concreto: number | null;
}

export const deleteAllDatasetItems = async () => {
  const conn = await getConnection();
  await conn.query("TRUNCATE TABLE dataset_item");
};

export const insertDatasetItems = async (items: DatasetItem[]) => {
  const conn = await getConnection();

  const sql = `
    INSERT INTO dataset_item (
      crecimiento_mercado,
      variabilidad_cemento,
      variabilidad_agregados,
      fecha,
      estacion,
      nro_clientes,
      cant_proyectos_total,
      tamanio_prom_obra,
      tiempo_prom_obra,
      tiempo_prom_entrega,
      precio_promedio,
      adelanto_entrega_proyecto,
      retraso_entrega_proyecto,
      concreto
    ) VALUES ?
  `;

  const values = items.map((i) => [
    i.crecimiento_mercado,
    i.variabilidad_cemento,
    i.variabilidad_agregados,
    new Date(i.fecha),
    i.estacion,
    i.nro_clientes,
    i.cant_proyectos_total,
    i.tamanio_prom_obra,
    i.tiempo_prom_obra,
    i.tiempo_prom_entrega,
    i.precio_promedio,
    i.adelanto_entrega_proyecto,
    i.retraso_entrega_proyecto,
    i.concreto,
  ]);

  await conn.query(sql, [values]);
};

export const getDatasetPaginated = async (page: number, limit: number) => {
  const db: Pool = await getConnection();
  const offset = (page - 1) * limit;

  const [rows] = await db.query("SELECT * FROM dataset_item", [limit, offset]);

  const [[{ total }]]: any = await db.query(
    "SELECT COUNT(*) AS total FROM dataset_item"
  );

  return {
    data: rows,
    pagination: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
    },
  };
};

export const getAllDatasetItems = async (
  fechaInicio: string,
  fechaFin: string
): Promise<IDatasetDashboard[]> => {
  const db: Pool = await getConnection();
  const [rows] = await db.query(
    "SELECT concreto, fecha, crecimiento_mercado, tamanio_prom_obra FROM dataset_item WHERE fecha BETWEEN ? AND ?",
    [fechaInicio, fechaFin]
  );

  return rows as IDatasetDashboard[];
};
