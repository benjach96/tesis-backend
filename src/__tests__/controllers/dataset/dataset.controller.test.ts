import { Request, Response } from "express";
import {
  uploadDataset,
  listDatasetItems,
  trainModel,
  lastDataset,
} from "../../../controllers/dataset/dataset.controller";
import * as datasetItemModel from "../../../models/dataset/datasetItem.model";
import * as datasetUploadModel from "../../../models/dataset/datasetUpload.model";
import * as datasetTrainModel from "../../../models/dataset/datasetTrain.model";
import { error, success } from "../../../utils/response";

jest.mock("../../../models/dataset/datasetItem.model");
jest.mock("../../../models/dataset/datasetUpload.model");
jest.mock("../../../models/dataset/datasetTrain.model");
jest.mock("../../../utils/response");

describe("Dataset Controller", () => {
  let mockRequest: Partial<Request>;
  let mockResponse: Partial<Response>;
  let mockJsonResponse: jest.Mock;
  let mockStatusResponse: jest.Mock;

  beforeEach(() => {
    jest.clearAllMocks();

    mockJsonResponse = jest.fn().mockReturnValue(undefined);
    mockStatusResponse = jest.fn().mockReturnValue({
      json: mockJsonResponse,
    });

    mockResponse = {
      json: mockJsonResponse,
      status: mockStatusResponse as any,
    };

    mockRequest = {};

    (success as jest.Mock).mockImplementation((msg, data) => ({
      message: msg,
      data,
    }));
    (error as jest.Mock).mockImplementation((msg, err) => ({
      error: msg,
      details: err,
    }));
  });

  describe("uploadDataset", () => {
    it("debe cargar dataset correctamente", async () => {
      const mockItems = [
        {
          crecimiento_mercado: 1.5,
          variabilidad_cemento: 2.3,
          variabilidad_agregados: 3.1,
          fecha: new Date(),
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

      mockRequest.body = mockItems;

      (datasetItemModel.deleteAllDatasetItems as jest.Mock).mockResolvedValue(
        undefined
      );
      (datasetItemModel.insertDatasetItems as jest.Mock).mockResolvedValue(
        undefined
      );
      (
        datasetUploadModel.registrarDatasetUpload as jest.Mock
      ).mockResolvedValue(undefined);

      await uploadDataset(mockRequest as Request, mockResponse as Response);

      expect(datasetItemModel.deleteAllDatasetItems).toHaveBeenCalled();
      expect(datasetItemModel.insertDatasetItems).toHaveBeenCalledWith(
        mockItems
      );
      expect(mockJsonResponse).toHaveBeenCalled();
    });

    it("debe retornar 400 con datos vacíos", async () => {
      mockRequest.body = [];

      await uploadDataset(mockRequest as Request, mockResponse as Response);

      expect(mockStatusResponse).toHaveBeenCalledWith(400);
    });

    it("debe retornar 400 si no es array", async () => {
      mockRequest.body = { not: "array" };

      await uploadDataset(mockRequest as Request, mockResponse as Response);

      expect(mockStatusResponse).toHaveBeenCalledWith(400);
    });

    it("debe retornar 500 en error de inserción", async () => {
      mockRequest.body = [{ test: "data" }];

      (datasetItemModel.deleteAllDatasetItems as jest.Mock).mockRejectedValue(
        new Error("DB error")
      );

      await uploadDataset(mockRequest as Request, mockResponse as Response);

      expect(mockStatusResponse).toHaveBeenCalledWith(500);
    });
  });

  describe("listDatasetItems", () => {
    it("debe listar items del dataset", async () => {
      mockRequest.query = { page: "1", limit: "10" };

      const mockResult = {
        data: [{ id: 1, concreto: 100 }],
        pagination: { page: 1, limit: 10, total: 20, totalPages: 2 },
      };

      (datasetItemModel.getDatasetPaginated as jest.Mock).mockResolvedValue(
        mockResult
      );

      await listDatasetItems(mockRequest as Request, mockResponse as Response);

      expect(datasetItemModel.getDatasetPaginated).toHaveBeenCalledWith(1, 10);
      expect(mockStatusResponse).toHaveBeenCalledWith(200);
      expect(mockJsonResponse).toHaveBeenCalled();
    });

    it("debe usar valores por defecto", async () => {
      mockRequest.query = {};

      (datasetItemModel.getDatasetPaginated as jest.Mock).mockResolvedValue({
        data: [],
        pagination: { page: 1, limit: 10, total: 0, totalPages: 0 },
      });

      await listDatasetItems(mockRequest as Request, mockResponse as Response);

      expect(datasetItemModel.getDatasetPaginated).toHaveBeenCalledWith(1, 10);
    });

    it("debe retornar 500 en error", async () => {
      mockRequest.query = {};

      (datasetItemModel.getDatasetPaginated as jest.Mock).mockRejectedValue(
        new Error("DB error")
      );

      await listDatasetItems(mockRequest as Request, mockResponse as Response);

      expect(mockStatusResponse).toHaveBeenCalledWith(500);
    });
  });

  describe("trainModel", () => {
    it("debe entrenar modelo correctamente", async () => {
      mockRequest.params = { id: "1" };

      const mockResult = { r2: 0.95, mae: 10.5, rmse: 15.3 };

      (datasetTrainModel.trainModelDataset as jest.Mock).mockResolvedValue(
        mockResult
      );
      (datasetTrainModel.updateDatasetModelInfo as jest.Mock).mockResolvedValue(
        undefined
      );

      await trainModel(mockRequest as Request, mockResponse as Response);

      expect(datasetTrainModel.trainModelDataset).toHaveBeenCalled();
      expect(mockStatusResponse).toHaveBeenCalledWith(200);
      expect(mockJsonResponse).toHaveBeenCalled();
    });

    it("debe usar id 0 cuando params.id es undefined", async () => {
      mockRequest.params = {};

      const mockResult = { r2: 0.95, mae: 10.5, rmse: 15.3 };

      (datasetTrainModel.trainModelDataset as jest.Mock).mockResolvedValue(
        mockResult
      );
      (datasetTrainModel.updateDatasetModelInfo as jest.Mock).mockResolvedValue(
        undefined
      );

      await trainModel(mockRequest as Request, mockResponse as Response);

      const updateCall = (datasetTrainModel.updateDatasetModelInfo as jest.Mock)
        .mock.calls[0][0];
      expect(updateCall.id).toBe(0);
    });

    it("debe retornar 500 en error de entrenamiento", async () => {
      mockRequest.params = { id: "1" };

      (datasetTrainModel.trainModelDataset as jest.Mock).mockRejectedValue(
        new Error("Training error")
      );

      await trainModel(mockRequest as Request, mockResponse as Response);

      expect(mockStatusResponse).toHaveBeenCalledWith(500);
    });
  });

  describe("lastDataset", () => {
    it("debe obtener última carga de dataset", async () => {
      const mockUpload = {
        id: 1,
        fecha_carga: new Date(),
        registros: 100,
      };

      (datasetUploadModel.lastDatasetUpload as jest.Mock).mockResolvedValue(
        mockUpload
      );

      await lastDataset(mockRequest as Request, mockResponse as Response);

      expect(datasetUploadModel.lastDatasetUpload).toHaveBeenCalled();
      expect(mockStatusResponse).toHaveBeenCalledWith(200);
      expect(mockJsonResponse).toHaveBeenCalled();
    });

    it("debe retornar 500 en error", async () => {
      (datasetUploadModel.lastDatasetUpload as jest.Mock).mockRejectedValue(
        new Error("DB error")
      );

      await lastDataset(mockRequest as Request, mockResponse as Response);

      expect(mockStatusResponse).toHaveBeenCalledWith(500);
    });
  });
});
