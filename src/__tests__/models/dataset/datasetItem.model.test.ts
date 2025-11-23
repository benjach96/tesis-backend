import { getConnection } from "../../../config/db";
import {
  deleteAllDatasetItems,
  insertDatasetItems,
  getDatasetPaginated,
  getAllDatasetItems,
} from "../../../models/dataset/datasetItem.model";

jest.mock("../../../config/db");

describe("datasetItem.model", () => {
  const mockQuery = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
    (getConnection as jest.Mock).mockResolvedValue({ query: mockQuery });
  });

  describe("deleteAllDatasetItems", () => {
    it("debe ejecutar TRUNCATE TABLE dataset_item", async () => {
      mockQuery.mockResolvedValueOnce(true);
      await deleteAllDatasetItems();
      expect(mockQuery).toHaveBeenCalledWith("TRUNCATE TABLE dataset_item");
    });

    it("debe propagar errores de base de datos", async () => {
      const error = new Error("Connection error");
      mockQuery.mockRejectedValueOnce(error);

      await expect(deleteAllDatasetItems()).rejects.toThrow("Connection error");
    });
  });

  describe("insertDatasetItems", () => {
    it("debe ejecutar INSERT INTO con los valores correctos", async () => {
      mockQuery.mockResolvedValueOnce(true);

      const mockItems = [
        {
          crecimiento_mercado: 1.5,
          variabilidad_cemento: 2.3,
          variabilidad_agregados: 3.1,
          fecha: new Date("2024-05-01"),
          estacion: "verano",
          nro_clientes: 10,
          cant_proyectos_total: 5,
          tamanio_prom_obra: 100,
          tiempo_prom_obra: 45,
          tiempo_prom_entrega: 5,
          precio_promedio: 1500,
          adelanto_entrega_proyecto: 2,
          retraso_entrega_proyecto: 1,
          concreto: 50.5,
        },
      ];

      await insertDatasetItems(mockItems);

      expect(mockQuery).toHaveBeenCalledTimes(1);

      const [sql, [values]] = mockQuery.mock.calls[0];
      expect(sql).toMatch(/INSERT INTO dataset_item/i);
      expect(values).toHaveLength(mockItems.length);
      expect(values[0][0]).toBe(1.5);
      expect(values[0][4]).toBe("verano");
    });

    it("debe manejar inserción con campo concreto = null", async () => {
      mockQuery.mockResolvedValueOnce(true);

      const mockItems = [
        {
          crecimiento_mercado: 2,
          variabilidad_cemento: 3,
          variabilidad_agregados: 4,
          fecha: new Date(),
          estacion: "invierno",
          nro_clientes: 20,
          cant_proyectos_total: 10,
          tamanio_prom_obra: 150,
          tiempo_prom_obra: 60,
          tiempo_prom_entrega: 7,
          precio_promedio: 2000,
          adelanto_entrega_proyecto: 1,
          retraso_entrega_proyecto: 2,
          concreto: null,
        },
      ];

      await insertDatasetItems(mockItems);

      expect(mockQuery).toHaveBeenCalled();
      const [sql, [values]] = mockQuery.mock.calls[0];
      expect(values[0][13]).toBeNull();
    });

    it("debe propagar errores de inserción", async () => {
      const error = new Error("Insert failed");
      mockQuery.mockRejectedValueOnce(error);

      await expect(insertDatasetItems([])).rejects.toThrow("Insert failed");
    });
  });

  describe("getDatasetPaginated", () => {
    it("debe retornar datos con paginación calculada correctamente", async () => {
      const mockRows = [{ id: 1, concreto: 100 }];
      const mockTotal = [{ total: 30 }];

      mockQuery
        .mockResolvedValueOnce([mockRows])
        .mockResolvedValueOnce([[mockTotal[0]]]);

      const result = await getDatasetPaginated(2, 10);

      expect(mockQuery).toHaveBeenCalledTimes(2);

      expect(mockQuery.mock.calls[0][0]).toMatch(
        /SELECT \* FROM dataset_item/i
      );
      expect(result.data).toEqual(mockRows);
      expect(result.pagination).toEqual({
        page: 2,
        limit: 10,
        total: 30,
        totalPages: 3,
      });
    });

    it("debe calcular totalPages correctamente", async () => {
      mockQuery
        .mockResolvedValueOnce([[]])
        .mockResolvedValueOnce([[{ total: 50 }]]);

      const result = await getDatasetPaginated(1, 10);

      expect(result.pagination.totalPages).toBe(5);
    });

    it("debe propagar errores de consulta", async () => {
      const error = new Error("Query failed");
      mockQuery.mockRejectedValueOnce(error);

      await expect(getDatasetPaginated(1, 10)).rejects.toThrow("Query failed");
    });
  });

  describe("getAllDatasetItems", () => {
    it("debe obtener items entre fechas especificadas", async () => {
      const mockItems = [
        {
          concreto: 250,
          fecha: "2025-11-20",
          crecimiento_mercado: 5.2,
          tamanio_prom_obra: 1000,
        },
        {
          concreto: 300,
          fecha: "2025-11-21",
          crecimiento_mercado: 6.0,
          tamanio_prom_obra: 1200,
        },
      ];

      mockQuery.mockResolvedValueOnce([mockItems]);

      const result = await getAllDatasetItems("2025-11-20", "2025-11-21");

      expect(mockQuery).toHaveBeenCalledWith(
        expect.stringContaining("SELECT concreto, fecha"),
        ["2025-11-20", "2025-11-21"]
      );
      expect(result).toEqual(mockItems);
    });

    it("debe retornar array vacío cuando no hay items", async () => {
      mockQuery.mockResolvedValueOnce([[]]);

      const result = await getAllDatasetItems("2025-01-01", "2025-01-02");

      expect(result).toEqual([]);
    });

    it("debe propagar errores de base de datos", async () => {
      const error = new Error("Database error");
      mockQuery.mockRejectedValueOnce(error);

      await expect(
        getAllDatasetItems("2025-11-20", "2025-11-21")
      ).rejects.toThrow("Database error");
    });
  });
});
