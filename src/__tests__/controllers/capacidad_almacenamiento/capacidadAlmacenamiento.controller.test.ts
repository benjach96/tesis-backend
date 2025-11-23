import { Request, Response } from "express";
import {
  registrarCapacidadAlmacenamiento,
  lastCapacidadAlmacenamiento,
} from "../../../controllers/capacidad_almacenamiento/capacidadAlmacenamiento.controller";
import * as capacidadModel from "../../../models/capacidad_almacenamiento/capacidadAlmacenamiento.model";
import { error, success } from "../../../utils/response";

jest.mock(
  "../../../models/capacidad_almacenamiento/capacidadAlmacenamiento.model"
);
jest.mock("../../../utils/response");

describe("CapacidadAlmacenamiento Controller", () => {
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

  describe("registrarCapacidadAlmacenamiento", () => {
    it("debe registrar una capacidad de almacenamiento correctamente", async () => {
      const mockCapacidadData = {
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

      const newCapacidadId = 1;

      mockRequest.body = mockCapacidadData;

      (
        capacidadModel.createCapacidadAlmacenamiento as jest.Mock
      ).mockResolvedValue(newCapacidadId);

      await registrarCapacidadAlmacenamiento(
        mockRequest as Request,
        mockResponse as Response
      );

      expect(capacidadModel.createCapacidadAlmacenamiento).toHaveBeenCalledWith(
        mockCapacidadData
      );
      expect(success).toHaveBeenCalledWith(
        "Capacidad de almacenamiento registrada correctamente",
        newCapacidadId
      );
      expect(mockJsonResponse).toHaveBeenCalled();
    });

    it("debe manejar errores al registrar capacidad de almacenamiento", async () => {
      const mockCapacidadData = {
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

      const mockError = new Error("Database connection failed");

      mockRequest.body = mockCapacidadData;

      (
        capacidadModel.createCapacidadAlmacenamiento as jest.Mock
      ).mockRejectedValue(mockError);

      await registrarCapacidadAlmacenamiento(
        mockRequest as Request,
        mockResponse as Response
      );

      expect(mockStatusResponse).toHaveBeenCalledWith(500);
      expect(error).toHaveBeenCalledWith(
        "Error al registrar la capacidad de almacenamiento",
        mockError
      );
      expect(mockJsonResponse).toHaveBeenCalled();
    });

    it("debe retornar status 500 cuando hay error", async () => {
      mockRequest.body = {};
      const mockError = new Error("Test error");

      (
        capacidadModel.createCapacidadAlmacenamiento as jest.Mock
      ).mockRejectedValue(mockError);

      await registrarCapacidadAlmacenamiento(
        mockRequest as Request,
        mockResponse as Response
      );

      expect(mockStatusResponse).toHaveBeenCalledWith(500);
    });
  });

  describe("lastCapacidadAlmacenamiento", () => {
    it("debe obtener la última capacidad de almacenamiento correctamente", async () => {
      const mockCapacidadActual = {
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

      (
        capacidadModel.getCapacidadAlmacenamientoActual as jest.Mock
      ).mockResolvedValue(mockCapacidadActual);

      await lastCapacidadAlmacenamiento(
        mockRequest as Request,
        mockResponse as Response
      );

      expect(
        capacidadModel.getCapacidadAlmacenamientoActual
      ).toHaveBeenCalled();
      expect(success).toHaveBeenCalledWith(
        "Última capacidad de almacenamiento obtenida correctamente",
        mockCapacidadActual
      );
      expect(mockJsonResponse).toHaveBeenCalled();
    });

    it("debe retornar null cuando no hay capacidad registrada", async () => {
      (
        capacidadModel.getCapacidadAlmacenamientoActual as jest.Mock
      ).mockResolvedValue(null);

      await lastCapacidadAlmacenamiento(
        mockRequest as Request,
        mockResponse as Response
      );

      expect(
        capacidadModel.getCapacidadAlmacenamientoActual
      ).toHaveBeenCalled();
      expect(success).toHaveBeenCalledWith(
        "Última capacidad de almacenamiento obtenida correctamente",
        null
      );
      expect(mockJsonResponse).toHaveBeenCalled();
    });

    it("debe manejar errores al obtener última capacidad de almacenamiento", async () => {
      const mockError = new Error("Database query failed");

      (
        capacidadModel.getCapacidadAlmacenamientoActual as jest.Mock
      ).mockRejectedValue(mockError);

      await lastCapacidadAlmacenamiento(
        mockRequest as Request,
        mockResponse as Response
      );

      expect(mockStatusResponse).toHaveBeenCalledWith(500);
      expect(error).toHaveBeenCalledWith(
        "Error al obtener la última capacidad de almacenamiento",
        mockError
      );
      expect(mockJsonResponse).toHaveBeenCalled();
    });
  });
});
