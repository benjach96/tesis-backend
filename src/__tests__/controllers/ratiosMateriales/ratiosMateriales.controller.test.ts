import { Request, Response } from "express";
import {
  registrarRatioMaterial,
  listAllRatioMateriales,
  lastRatioMaterial,
} from "../../../controllers/ratiosMateriales/ratiosMateriales.controller";
import * as ratioModel from "../../../models/ratio_material/ratioMaterial.model";
import { error, success } from "../../../utils/response";

jest.mock("../../../models/ratio_material/ratioMaterial.model");
jest.mock("../../../utils/response");

describe("RatiosMateriales Controller", () => {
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

  describe("registrarRatioMaterial", () => {
    it("debe registrar ratio de material correctamente", async () => {
      const mockRatioData = {
        cemento: 0.35,
        arena_lavada: 0.75,
        piedra_humeda: 0.85,
        agua: 0.2,
        fibra: 0.01,
        aditivo: 0.005,
        alambre: 0.02,
        desmoldante: 0.01,
        distanciadores: 0.05,
        tralicho: 0.03,
        petroleo: 0.015,
        tecnopor: 0.02,
        transporte: 0.1,
      };

      mockRequest.body = mockRatioData;

      (ratioModel.createRatioMaterial as jest.Mock).mockResolvedValue(1);

      await registrarRatioMaterial(
        mockRequest as Request,
        mockResponse as Response
      );

      expect(ratioModel.createRatioMaterial).toHaveBeenCalledWith(
        mockRatioData
      );
      expect(mockJsonResponse).toHaveBeenCalled();
    });

    it("debe retornar 500 en error de inserción", async () => {
      mockRequest.body = {};

      (ratioModel.createRatioMaterial as jest.Mock).mockRejectedValue(
        new Error("DB error")
      );

      await registrarRatioMaterial(
        mockRequest as Request,
        mockResponse as Response
      );

      expect(mockStatusResponse).toHaveBeenCalledWith(500);
    });
  });

  describe("listAllRatioMateriales", () => {
    it("debe listar todos los ratios de materiales", async () => {
      const mockRatios = [
        {
          id: 1,
          cemento: 0.35,
          arena_lavada: 0.75,
          piedra_humeda: 0.85,
          agua: 0.2,
          fibra: 0.01,
          aditivo: 0.005,
          alambre: 0.02,
          desmoldante: 0.01,
          distanciadores: 0.05,
          tralicho: 0.03,
          petroleo: 0.015,
          tecnopor: 0.02,
          transporte: 0.1,
        },
      ];

      (ratioModel.getListAllRatiosMaterial as jest.Mock).mockResolvedValue(
        mockRatios
      );

      await listAllRatioMateriales(
        mockRequest as Request,
        mockResponse as Response
      );

      expect(ratioModel.getListAllRatiosMaterial).toHaveBeenCalled();
      expect(mockStatusResponse).toHaveBeenCalledWith(200);
      expect(mockJsonResponse).toHaveBeenCalled();
    });

    it("debe retornar array vacío cuando no hay ratios", async () => {
      (ratioModel.getListAllRatiosMaterial as jest.Mock).mockResolvedValue([]);

      await listAllRatioMateriales(
        mockRequest as Request,
        mockResponse as Response
      );

      expect(mockStatusResponse).toHaveBeenCalledWith(200);
    });

    it("debe retornar 500 en error", async () => {
      (ratioModel.getListAllRatiosMaterial as jest.Mock).mockRejectedValue(
        new Error("DB error")
      );

      await listAllRatioMateriales(
        mockRequest as Request,
        mockResponse as Response
      );

      expect(mockStatusResponse).toHaveBeenCalledWith(500);
    });
  });

  describe("lastRatioMaterial", () => {
    it("debe obtener último ratio de material", async () => {
      const mockRatio = {
        id: 1,
        cemento: 0.35,
        arena_lavada: 0.75,
        piedra_humeda: 0.85,
        agua: 0.2,
        fibra: 0.01,
        aditivo: 0.005,
        alambre: 0.02,
        desmoldante: 0.01,
        distanciadores: 0.05,
        tralicho: 0.03,
        petroleo: 0.015,
        tecnopor: 0.02,
        transporte: 0.1,
      };

      (ratioModel.getRatioActual as jest.Mock).mockResolvedValue(mockRatio);

      await lastRatioMaterial(mockRequest as Request, mockResponse as Response);

      expect(ratioModel.getRatioActual).toHaveBeenCalled();
      expect(mockStatusResponse).toHaveBeenCalledWith(200);
      expect(mockJsonResponse).toHaveBeenCalled();
    });

    it("debe retornar null cuando no hay ratios", async () => {
      (ratioModel.getRatioActual as jest.Mock).mockResolvedValue(null);

      await lastRatioMaterial(mockRequest as Request, mockResponse as Response);

      expect(mockStatusResponse).toHaveBeenCalledWith(200);
    });

    it("debe retornar 500 en error", async () => {
      (ratioModel.getRatioActual as jest.Mock).mockRejectedValue(
        new Error("DB error")
      );

      await lastRatioMaterial(mockRequest as Request, mockResponse as Response);

      expect(mockStatusResponse).toHaveBeenCalledWith(500);
    });
  });
});
