import { getConnection } from "../../../config/db";
import {
  registrarDatasetUpload,
  lastDatasetUpload,
  IDatasetUploadRegister,
  IDatasetUpload,
} from "../../../models/dataset/datasetUpload.model";

jest.mock("../../../config/db");

describe("datasetUpload.model", () => {
  const mockQuery = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
    (getConnection as jest.Mock).mockResolvedValue({ query: mockQuery });
  });

  describe("registrarDatasetUpload", () => {
    it("debe ejecutar un INSERT con los valores correctos", async () => {
      mockQuery.mockResolvedValueOnce(true);

      const dataset: IDatasetUploadRegister = {
        fecha_carga: new Date("2024-06-15T10:00:00Z"),
        registros: 3000,
        archivo: "data.csv",
      };

      await registrarDatasetUpload(dataset);

      expect(mockQuery).toHaveBeenCalledTimes(1);
      const [sql, values] = mockQuery.mock.calls[0];

      expect(sql).toMatch(/INSERT INTO dataset_upload/i);
      expect(values).toEqual([
        dataset.fecha_carga,
        dataset.registros,
        dataset.archivo,
      ]);
    });
  });

  describe("lastDatasetUpload", () => {
    it("debe retornar el último dataset si existe", async () => {
      const mockRow: IDatasetUpload = {
        fecha_carga: new Date("2024-06-15T10:00:00Z"),
        registros: 3000,
        archivo: "data.csv",
        r2: 95,
        mae: 0.2,
        rmse: 0.3,
        entrenado: 1,
      };

      mockQuery.mockResolvedValueOnce([[mockRow]]);

      const result = await lastDatasetUpload();

      expect(mockQuery).toHaveBeenCalledTimes(1);
      const [sql] = mockQuery.mock.calls[0];
      expect(sql).toMatch(/SELECT \* FROM dataset_upload/i);
      expect(result).toEqual(mockRow);
    });

    it("debe retornar null si no hay registros", async () => {
      mockQuery.mockResolvedValueOnce([[]]);
      const result = await lastDatasetUpload();
      expect(result).toBeNull();
    });
  });
});
