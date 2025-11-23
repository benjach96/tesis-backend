import axios from "axios";
import { getConnection } from "../../../config/db";

process.env.ML_API_URL = "http://localhost:5000";
import {
  trainModelDataset,
  updateDatasetModelInfo,
} from "../../../models/dataset/datasetTrain.model";

jest.mock("axios");
jest.mock("../../../config/db");

describe("datasetTrain.model", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    process.env.ML_API_URL = "http://localhost:5000";
  });

  describe("trainModelDataset", () => {
    it("debe retornar los datos cuando la API responde correctamente", async () => {
      const mockData = { r2: 0.95, mae: 1.2, rmse: 0.8 };
      (axios.get as jest.Mock).mockResolvedValueOnce({ data: mockData });

      const result = await trainModelDataset();

      expect(axios.get).toHaveBeenCalledWith("http://localhost:5000/train");
      expect(result).toEqual(mockData);
    });

    it("debe lanzar error si la llamada HTTP falla", async () => {
      (axios.get as jest.Mock).mockRejectedValueOnce(
        new Error("Network error")
      );

      await expect(trainModelDataset()).rejects.toThrow(
        "No se pudo entrenar el modelo"
      );
    });
  });

  describe("updateDatasetModelInfo", () => {
    it("debe ejecutar un UPDATE correctamente con los valores esperados", async () => {
      const mockQuery = jest.fn().mockResolvedValueOnce(true);
      (getConnection as jest.Mock).mockResolvedValueOnce({ query: mockQuery });

      const modelInfo = {
        id: 1,
        r2: 95.2,
        mae: 0.25,
        rmse: 0.5,
        fechaEntrenamiento: new Date(),
      };

      await updateDatasetModelInfo(modelInfo);

      expect(getConnection).toHaveBeenCalled();

      expect(mockQuery).toHaveBeenCalledTimes(1);
      const [sql, values] = mockQuery.mock.calls[0];
      expect(sql).toMatch(/UPDATE dataset_upload/i);
      expect(values).toEqual([
        modelInfo.r2,
        modelInfo.mae,
        modelInfo.rmse,
        modelInfo.fechaEntrenamiento,
        modelInfo.id,
      ]);
    });

    it("debe propagar errores del query", async () => {
      const mockQuery = jest.fn().mockRejectedValueOnce(new Error("DB fail"));
      (getConnection as jest.Mock).mockResolvedValueOnce({ query: mockQuery });

      await expect(
        updateDatasetModelInfo({
          id: 1,
          r2: 90,
          mae: 0.3,
          rmse: 0.6,
          fechaEntrenamiento: new Date(),
        })
      ).rejects.toThrow("DB fail");
    });
  });
});
