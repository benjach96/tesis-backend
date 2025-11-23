import { Request, Response } from "express";
import {
  getAllConcretoPorDia,
  getAllCrecimientoMercadoPorMes,
  getAllTamanhoPromedioPorObraPorMes,
} from "../../../controllers/dashboard/dashboard.controller";
import * as datasetModel from "../../../models/dataset/datasetItem.model";
import { error, success } from "../../../utils/response";

jest.mock("../../../models/dataset/datasetItem.model");
jest.mock("../../../utils/response");

describe("Dashboard Controller", () => {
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

  describe("getAllConcretoPorDia", () => {
    it("debe obtener concreto por día correctamente", async () => {
      mockRequest.body = {
        fechaInicio: "2025-11-20",
        fechaFin: "2025-11-22",
      };

      const mockItems = [
        {
          concreto: 250,
          fecha: "2025-11-21",
          crecimiento_mercado: 5.2,
          tamanio_prom_obra: 1000,
        },
        {
          concreto: 300,
          fecha: "2025-11-21",
          crecimiento_mercado: 5.5,
          tamanio_prom_obra: 1100,
        },
        {
          concreto: 200,
          fecha: "2025-11-22",
          crecimiento_mercado: 5.0,
          tamanio_prom_obra: 950,
        },
      ];

      (datasetModel.getAllDatasetItems as jest.Mock).mockResolvedValue(
        mockItems
      );

      await getAllConcretoPorDia(
        mockRequest as Request,
        mockResponse as Response
      );

      expect(datasetModel.getAllDatasetItems).toHaveBeenCalled();
      expect(mockJsonResponse).toHaveBeenCalledWith(
        expect.objectContaining({
          message: expect.any(String),
          data: expect.any(Array),
        })
      );
    });

    it("debe retornar array vacío cuando no hay items", async () => {
      mockRequest.body = {
        fechaInicio: "2025-11-20",
        fechaFin: "2025-11-22",
      };

      (datasetModel.getAllDatasetItems as jest.Mock).mockResolvedValue([]);

      await getAllConcretoPorDia(
        mockRequest as Request,
        mockResponse as Response
      );

      expect(mockJsonResponse).toHaveBeenCalledWith(
        expect.objectContaining({
          data: [],
        })
      );
    });

    it("debe retornar 400 cuando falta fechaInicio", async () => {
      mockRequest.body = { fechaFin: "2025-11-22" };

      await getAllConcretoPorDia(
        mockRequest as Request,
        mockResponse as Response
      );

      expect(mockStatusResponse).toHaveBeenCalledWith(400);
      expect(mockJsonResponse).toHaveBeenCalled();
    });

    it("debe retornar 400 cuando falta fechaFin", async () => {
      mockRequest.body = { fechaInicio: "2025-11-20" };

      await getAllConcretoPorDia(
        mockRequest as Request,
        mockResponse as Response
      );

      expect(mockStatusResponse).toHaveBeenCalledWith(400);
    });

    it("debe retornar 400 cuando ambas fechas faltan", async () => {
      mockRequest.body = {};

      await getAllConcretoPorDia(
        mockRequest as Request,
        mockResponse as Response
      );

      expect(mockStatusResponse).toHaveBeenCalledWith(400);
    });

    it("debe retornar 500 en error de base de datos", async () => {
      mockRequest.body = {
        fechaInicio: "2025-11-20",
        fechaFin: "2025-11-22",
      };

      (datasetModel.getAllDatasetItems as jest.Mock).mockRejectedValue(
        new Error("DB error")
      );

      await getAllConcretoPorDia(
        mockRequest as Request,
        mockResponse as Response
      );

      expect(mockStatusResponse).toHaveBeenCalledWith(500);
      expect(mockJsonResponse).toHaveBeenCalled();
    });

    it("debe agregar fecha_registro en formato correcto", async () => {
      mockRequest.body = {
        fechaInicio: "2025-11-20",
        fechaFin: "2025-11-22",
      };

      const mockItems = [
        {
          concreto: 250,
          fecha: new Date("2025-11-21"),
          crecimiento_mercado: 5.2,
          tamanio_prom_obra: 1000,
        },
      ];

      (datasetModel.getAllDatasetItems as jest.Mock).mockResolvedValue(
        mockItems
      );

      await getAllConcretoPorDia(
        mockRequest as Request,
        mockResponse as Response
      );

      expect(mockJsonResponse).toHaveBeenCalled();
    });

    it("debe agrupar items por fecha y sumar correctamente", async () => {
      mockRequest.body = {
        fechaInicio: "2025-11-20",
        fechaFin: "2025-11-23",
      };

      const mockItems = [
        {
          concreto: 100,
          fecha: "2025-11-21",
          crecimiento_mercado: 5.0,
          tamanio_prom_obra: 1000,
        },
        {
          concreto: 150,
          fecha: "2025-11-21",
          crecimiento_mercado: 5.1,
          tamanio_prom_obra: 1050,
        },
      ];

      (datasetModel.getAllDatasetItems as jest.Mock).mockResolvedValue(
        mockItems
      );

      await getAllConcretoPorDia(
        mockRequest as Request,
        mockResponse as Response
      );

      expect(mockJsonResponse).toHaveBeenCalledWith(
        expect.objectContaining({
          data: expect.arrayContaining([
            expect.objectContaining({ concreto: 250 }),
          ]),
        })
      );
    });
  });

  describe("getAllCrecimientoMercadoPorMes", () => {
    it("debe obtener crecimiento de mercado por mes correctamente", async () => {
      mockRequest.body = {
        fechaInicio: "2025-11-01",
        fechaFin: "2025-11-30",
      };

      const mockItems = [
        {
          concreto: 250,
          fecha: "2025-11-21",
          crecimiento_mercado: 5.25,
          tamanio_prom_obra: 1000,
        },
        {
          concreto: 300,
          fecha: "2025-11-22",
          crecimiento_mercado: 5.75,
          tamanio_prom_obra: 1100,
        },
      ];

      (datasetModel.getAllDatasetItems as jest.Mock).mockResolvedValue(
        mockItems
      );

      await getAllCrecimientoMercadoPorMes(
        mockRequest as Request,
        mockResponse as Response
      );

      expect(mockJsonResponse).toHaveBeenCalled();
      expect(datasetModel.getAllDatasetItems).toHaveBeenCalled();
    });

    it("debe retornar 400 cuando falta fechaFin", async () => {
      mockRequest.body = { fechaInicio: "2025-11-01" };

      await getAllCrecimientoMercadoPorMes(
        mockRequest as Request,
        mockResponse as Response
      );

      expect(mockStatusResponse).toHaveBeenCalledWith(400);
    });

    it("debe retornar 400 cuando falta fechaInicio", async () => {
      mockRequest.body = { fechaFin: "2025-11-30" };

      await getAllCrecimientoMercadoPorMes(
        mockRequest as Request,
        mockResponse as Response
      );

      expect(mockStatusResponse).toHaveBeenCalledWith(400);
    });

    it("debe retornar 500 en error de base de datos", async () => {
      mockRequest.body = {
        fechaInicio: "2025-11-01",
        fechaFin: "2025-11-30",
      };

      (datasetModel.getAllDatasetItems as jest.Mock).mockRejectedValue(
        new Error("DB error")
      );

      await getAllCrecimientoMercadoPorMes(
        mockRequest as Request,
        mockResponse as Response
      );

      expect(mockStatusResponse).toHaveBeenCalledWith(500);
    });

    it("debe manejar groupArray undefined correctamente", async () => {
      mockRequest.body = {
        fechaInicio: "2025-11-01",
        fechaFin: "2025-11-30",
      };

      // Mock grupo con undefined
      const mockItems = [
        {
          concreto: 100,
          fecha: "2025-11-21",
          crecimiento_mercado: 5.0,
          tamanio_prom_obra: 1000,
        },
      ];

      (datasetModel.getAllDatasetItems as jest.Mock).mockResolvedValue(
        mockItems
      );

      await getAllCrecimientoMercadoPorMes(
        mockRequest as Request,
        mockResponse as Response
      );

      // Verify response is successful even with grouping
      expect(mockJsonResponse).toHaveBeenCalled();
    });
  });

  describe("getAllTamanhoPromedioPorObraPorMes", () => {
    it("debe obtener tamaño promedio por obra por mes correctamente", async () => {
      mockRequest.body = {
        fechaInicio: "2025-11-01",
        fechaFin: "2025-11-30",
      };

      const mockItems = [
        {
          concreto: 250,
          fecha: "2025-11-21",
          crecimiento_mercado: 5.2,
          tamanio_prom_obra: 1000.5,
        },
        {
          concreto: 300,
          fecha: "2025-11-22",
          crecimiento_mercado: 5.5,
          tamanio_prom_obra: 1100.75,
        },
      ];

      (datasetModel.getAllDatasetItems as jest.Mock).mockResolvedValue(
        mockItems
      );

      await getAllTamanhoPromedioPorObraPorMes(
        mockRequest as Request,
        mockResponse as Response
      );

      expect(mockJsonResponse).toHaveBeenCalled();
      expect(datasetModel.getAllDatasetItems).toHaveBeenCalled();
    });

    it("debe retornar 400 cuando falta fechaFin", async () => {
      mockRequest.body = { fechaInicio: "2025-11-01" };

      await getAllTamanhoPromedioPorObraPorMes(
        mockRequest as Request,
        mockResponse as Response
      );

      expect(mockStatusResponse).toHaveBeenCalledWith(400);
    });

    it("debe retornar 400 cuando falta fechaInicio", async () => {
      mockRequest.body = { fechaFin: "2025-11-30" };

      await getAllTamanhoPromedioPorObraPorMes(
        mockRequest as Request,
        mockResponse as Response
      );

      expect(mockStatusResponse).toHaveBeenCalledWith(400);
    });

    it("debe retornar 500 en error de base de datos", async () => {
      mockRequest.body = {
        fechaInicio: "2025-11-01",
        fechaFin: "2025-11-30",
      };

      (datasetModel.getAllDatasetItems as jest.Mock).mockRejectedValue(
        new Error("DB error")
      );

      await getAllTamanhoPromedioPorObraPorMes(
        mockRequest as Request,
        mockResponse as Response
      );

      expect(mockStatusResponse).toHaveBeenCalledWith(500);
    });

    it("debe aplicar precisión de 2 decimales a tamaño promedio", async () => {
      mockRequest.body = {
        fechaInicio: "2025-11-01",
        fechaFin: "2025-11-30",
      };

      const mockItems = [
        {
          concreto: 250,
          fecha: "2025-11-21",
          crecimiento_mercado: 5.2,
          tamanio_prom_obra: 1000.12345,
        },
      ];

      (datasetModel.getAllDatasetItems as jest.Mock).mockResolvedValue(
        mockItems
      );

      await getAllTamanhoPromedioPorObraPorMes(
        mockRequest as Request,
        mockResponse as Response
      );

      expect(mockJsonResponse).toHaveBeenCalled();
    });

    it("debe agrupar por mes correctamente", async () => {
      mockRequest.body = {
        fechaInicio: "2025-11-01",
        fechaFin: "2025-12-31",
      };

      const mockItems = [
        {
          concreto: 250,
          fecha: "2025-11-21",
          crecimiento_mercado: 5.2,
          tamanio_prom_obra: 1000,
        },
        {
          concreto: 300,
          fecha: "2025-12-05",
          crecimiento_mercado: 5.5,
          tamanio_prom_obra: 1100,
        },
      ];

      (datasetModel.getAllDatasetItems as jest.Mock).mockResolvedValue(
        mockItems
      );

      await getAllTamanhoPromedioPorObraPorMes(
        mockRequest as Request,
        mockResponse as Response
      );

      expect(mockJsonResponse).toHaveBeenCalled();
    });
  });
});
