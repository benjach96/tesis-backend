import { Request, Response } from "express";
import {
  registrarStockMaterial,
  lastStockMaterial,
} from "../../../controllers/stock_material/stockMaterial.controller";
import * as stockModel from "../../../models/stock_material/stockMaterial.model";
import { error, success } from "../../../utils/response";

jest.mock("../../../models/stock_material/stockMaterial.model");
jest.mock("../../../utils/response");

describe("StockMaterial Controller", () => {
  let mockRequest: Partial<Request> = {};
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

  describe("registrarStockMaterial", () => {
    it("debe registrar stock de material correctamente", async () => {
      const mockStockData = {
        cemento: 100,
        arena_lavada: 150,
        piedra_humeda: 200,
        agua: 50,
        fibra: 10,
        aditivo: 5,
        alambre: 20,
        desmoldante: 15,
        distanciadores: 25,
        tralicho: 30,
        petroleo: 40,
        tecnopor: 35,
        transporte: 60,
      };

      mockRequest.body = mockStockData;

      (stockModel.createStockMaterial as jest.Mock).mockResolvedValue(1);

      await registrarStockMaterial(
        mockRequest as Request,
        mockResponse as Response
      );

      expect(stockModel.createStockMaterial).toHaveBeenCalledWith(
        mockStockData
      );
      expect(mockJsonResponse).toHaveBeenCalled();
    });

    it("debe retornar 500 en error de inserción", async () => {
      mockRequest.body = {};

      (stockModel.createStockMaterial as jest.Mock).mockRejectedValue(
        new Error("DB error")
      );

      await registrarStockMaterial(
        mockRequest as Request,
        mockResponse as Response
      );

      expect(mockStatusResponse).toHaveBeenCalledWith(500);
    });
  });

  describe("lastStockMaterial", () => {
    it("debe obtener último stock de material", async () => {
      const mockStock = {
        id: 1,
        cemento: 100,
        arena_lavada: 150,
        piedra_humeda: 200,
        agua: 50,
        fibra: 10,
        aditivo: 5,
        alambre: 20,
        desmoldante: 15,
        distanciadores: 25,
        tralicho: 30,
        petroleo: 40,
        tecnopor: 35,
        transporte: 60,
      };

      (stockModel.getStockMaterialActual as jest.Mock).mockResolvedValue(
        mockStock
      );

      await lastStockMaterial(mockRequest as Request, mockResponse as Response);

      expect(stockModel.getStockMaterialActual).toHaveBeenCalled();
      expect(mockJsonResponse).toHaveBeenCalled();
    });

    it("debe retornar null cuando no hay stock", async () => {
      (stockModel.getStockMaterialActual as jest.Mock).mockResolvedValue(null);

      await lastStockMaterial(mockRequest as Request, mockResponse as Response);

      expect(mockJsonResponse).toHaveBeenCalled();
    });

    it("debe retornar 500 en error", async () => {
      (stockModel.getStockMaterialActual as jest.Mock).mockRejectedValue(
        new Error("DB error")
      );

      await lastStockMaterial(mockRequest as Request, mockResponse as Response);

      expect(mockStatusResponse).toHaveBeenCalledWith(500);
    });
  });
});
