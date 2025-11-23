import { Request, Response } from "express";
import { predictConcretoHandler } from "../../../controllers/predict/predict.controller";
import * as predictModel from "../../../models/predict/predict.model";
import * as ratioModel from "../../../models/ratio_material/ratioMaterial.model";
import { error, success } from "../../../utils/response";

jest.mock("../../../models/predict/predict.model");
jest.mock("../../../models/ratio_material/ratioMaterial.model");
jest.mock("../../../utils/response");

describe("Predict Controller", () => {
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

  describe("predictConcretoHandler", () => {
    const validInput = {
      crecimiento_mercado: 1.2,
      variabilidad_cemento: 0.5,
      variabilidad_agregados: 0.3,
      fecha: "2025-11-20",
      estacion: "verano",
      nro_clientes: 10,
      cant_proyectos_total: 5,
      tamanio_prom_obra: 100,
      tiempo_prom_obra: 30,
      tiempo_prom_entrega: 15,
      precio_promedio: 200,
      adelanto_entrega_proyecto: 5,
      retraso_entrega_proyecto: 2,
    };

    it("debe realizar predicción correctamente", async () => {
      mockRequest.body = validInput;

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

      (predictModel.predictConcreto as jest.Mock).mockResolvedValue(250);
      (ratioModel.getRatioActual as jest.Mock).mockResolvedValue(mockRatio);

      await predictConcretoHandler(
        mockRequest as Request,
        mockResponse as Response
      );

      expect(predictModel.predictConcreto).toHaveBeenCalled();
      expect(ratioModel.getRatioActual).toHaveBeenCalled();
      expect(mockStatusResponse).toHaveBeenCalledWith(200);
      expect(mockJsonResponse).toHaveBeenCalled();
    });

    it("debe retornar 400 con campo faltante", async () => {
      const incompleteInput = { ...validInput };
      delete (incompleteInput as any).crecimiento_mercado;

      mockRequest.body = incompleteInput;

      await predictConcretoHandler(
        mockRequest as Request,
        mockResponse as Response
      );

      expect(mockStatusResponse).toHaveBeenCalledWith(400);
    });

    it("debe calcular anio y mes desde fecha", async () => {
      mockRequest.body = validInput;

      (predictModel.predictConcreto as jest.Mock).mockResolvedValue(250);
      (ratioModel.getRatioActual as jest.Mock).mockResolvedValue(null);

      await predictConcretoHandler(
        mockRequest as Request,
        mockResponse as Response
      );

      const callArgs = (predictModel.predictConcreto as jest.Mock).mock
        .calls[0][0];
      expect(callArgs.anio).toBe(2025);
      expect(callArgs.mes).toBe(11);
    });

    it("debe calcular estaciones correctamente", async () => {
      mockRequest.body = { ...validInput, estacion: "invierno" };

      (predictModel.predictConcreto as jest.Mock).mockResolvedValue(250);
      (ratioModel.getRatioActual as jest.Mock).mockResolvedValue(null);

      await predictConcretoHandler(
        mockRequest as Request,
        mockResponse as Response
      );

      const callArgs = (predictModel.predictConcreto as jest.Mock).mock
        .calls[0][0];
      expect(callArgs.estacion_invierno).toBe(1);
      expect(callArgs.estacion_verano).toBe(0);
    });

    it("debe calcular estación primavera correctamente", async () => {
      mockRequest.body = { ...validInput, estacion: "primavera" };

      (predictModel.predictConcreto as jest.Mock).mockResolvedValue(250);
      (ratioModel.getRatioActual as jest.Mock).mockResolvedValue(null);

      await predictConcretoHandler(
        mockRequest as Request,
        mockResponse as Response
      );

      const callArgs = (predictModel.predictConcreto as jest.Mock).mock
        .calls[0][0];
      expect(callArgs.estacion_primavera).toBe(1);
      expect(callArgs.estacion_invierno).toBe(0);
    });

    it("debe calcular estación otoño correctamente", async () => {
      mockRequest.body = { ...validInput, estacion: "otoño" };

      (predictModel.predictConcreto as jest.Mock).mockResolvedValue(250);
      (ratioModel.getRatioActual as jest.Mock).mockResolvedValue(null);

      await predictConcretoHandler(
        mockRequest as Request,
        mockResponse as Response
      );

      const callArgs = (predictModel.predictConcreto as jest.Mock).mock
        .calls[0][0];
      expect(callArgs.estacion_otoño).toBe(1);
      expect(callArgs.estacion_verano).toBe(0);
    });

    it("debe retornar 500 en error de predicción", async () => {
      mockRequest.body = validInput;

      (predictModel.predictConcreto as jest.Mock).mockRejectedValue(
        new Error("API error")
      );

      await predictConcretoHandler(
        mockRequest as Request,
        mockResponse as Response
      );

      expect(mockStatusResponse).toHaveBeenCalledWith(500);
    });

    it("debe usar fallback 0 cuando ratio materials es null", async () => {
      mockRequest.body = validInput;

      (predictModel.predictConcreto as jest.Mock).mockResolvedValue(250);
      (ratioModel.getRatioActual as jest.Mock).mockResolvedValue(null);

      await predictConcretoHandler(
        mockRequest as Request,
        mockResponse as Response
      );

      expect(mockStatusResponse).toHaveBeenCalledWith(200);
      expect(mockJsonResponse).toHaveBeenCalledWith(
        expect.objectContaining({
          data: expect.objectContaining({
            materiales: expect.arrayContaining([
              expect.objectContaining({
                cant: "0.00",
                label: "Cemento",
              }),
            ]),
          }),
        })
      );
    });

    it("debe validar todos los campos requeridos faltantes", async () => {
      const requiredFields = [
        "crecimiento_mercado",
        "variabilidad_cemento",
        "variabilidad_agregados",
        "fecha",
        "estacion",
        "nro_clientes",
        "cant_proyectos_total",
        "tamanio_prom_obra",
        "tiempo_prom_obra",
        "tiempo_prom_entrega",
        "precio_promedio",
        "adelanto_entrega_proyecto",
        "retraso_entrega_proyecto",
      ];

      for (const field of requiredFields) {
        const incompleteInput = { ...validInput };
        delete (incompleteInput as any)[field];

        mockRequest.body = incompleteInput;
        jest.clearAllMocks();

        await predictConcretoHandler(
          mockRequest as Request,
          mockResponse as Response
        );

        expect(mockStatusResponse).toHaveBeenCalledWith(400);
      }
    });
  });
});
