import { Pool, RowDataPacket } from "mysql2/promise";
import { getConnection } from "../config/db";
import { IMaterial } from "../interfaces/materiales";

export const createMaterial = async <T extends IMaterial>(
  tableName: string,
  material: T
): Promise<number> => {
  const db: Pool = await getConnection();
  const [result] = await db.query<any>(
    `INSERT INTO ${tableName} (cemento, arena_lavada, piedra_humeda, agua, fibra, aditivo, alambre, desmoldante, distanciadores, tralicho, petroleo, tecnopor, transporte, fecha_registro) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      material.cemento,
      material.arena_lavada,
      material.piedra_humeda,
      material.agua,
      material.fibra,
      material.aditivo,
      material.alambre,
      material.desmoldante,
      material.distanciadores,
      material.tralicho,
      material.petroleo,
      material.tecnopor,
      material.transporte,
      new Date(),
    ]
  );

  return result.insertId;
};

export const getLatestMaterial = async <T>(
  tableName: string
): Promise<T | null> => {
  const db: Pool = await getConnection();
  const [rows] = await db.query<RowDataPacket[]>(
    `SELECT * FROM ${tableName} ORDER BY id DESC LIMIT 1`
  );

  if (rows.length === 0) {
    return null;
  }
  return rows[0] as T;
};

export const getAllMaterials = async <T>(tableName: string): Promise<T[]> => {
  const db: Pool = await getConnection();
  const [rows] = await db.query<RowDataPacket[]>(
    `SELECT * FROM ${tableName} ORDER BY id DESC`
  );
  return rows as T[];
};
