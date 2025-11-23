import axios from "axios";

process.env.ML_API_URL = "http://localhost:5000";

import {
  predictConcreto,
  PredictionInput,
} from "../../../models/predict/predict.model";

jest.mock("axios");
const mockedAxios = axios as jest.Mocked<typeof axios>;

describe("predictConcreto", () => {
  const mockInput: PredictionInput = {
    crecimiento_mercado: 1.2,
    variabilidad_cemento: 0.5,
    variabilidad_agregados: 0.3,
    fecha: "2025-11-01",
    estacion: "verano",
    nro_clientes: 10,
    cant_proyectos_total: 5,
    tamanio_prom_obra: 100,
    tiempo_prom_obra: 30,
    tiempo_prom_entrega: 15,
    precio_promedio: 200,
    adelanto_entrega_proyecto: 5,
    retraso_entrega_proyecto: 2,
    anio: 2025,
    mes: 11,
    estacion_verano: 1,
    estacion_invierno: 0,
    estacion_primavera: 0,
    estacion_otoño: 0,
  };

  afterEach(() => {
    jest.clearAllMocks();
  });

  it("debe retornar el valor predicho correctamente", async () => {
    const mockResponse = { data: { predicted_value: 123.45 } };
    mockedAxios.post.mockResolvedValueOnce(mockResponse);

    const result = await predictConcreto(mockInput);

    expect(mockedAxios.post).toHaveBeenCalledWith(
      "http://localhost:5000/predict",
      mockInput,
      { headers: { "Content-Type": "application/json" } }
    );

    expect(result).toBe(123.45);
  });

  it("debe lanzar un error si la API falla", async () => {
    mockedAxios.post.mockRejectedValueOnce(new Error("Error de red"));

    await expect(predictConcreto(mockInput)).rejects.toThrow(
      "No se pudo entrenar el modelo"
    );
  });

  it("debe retornar un número como predicción", async () => {
    const mockResponse = { data: { predicted_value: 250.75 } };
    mockedAxios.post.mockResolvedValueOnce(mockResponse);

    const result = await predictConcreto(mockInput);

    expect(typeof result).toBe("number");
    expect(result).toBe(250.75);
  });

  it("debe enviar todos los campos requeridos en el input", async () => {
    const mockResponse = { data: { predicted_value: 150 } };
    mockedAxios.post.mockResolvedValueOnce(mockResponse);

    const customInput: PredictionInput = {
      crecimiento_mercado: 2.5,
      variabilidad_cemento: 1.0,
      variabilidad_agregados: 0.5,
      fecha: "2025-11-22",
      estacion: "invierno",
      nro_clientes: 20,
      cant_proyectos_total: 10,
      tamanio_prom_obra: 500,
      tiempo_prom_obra: 50,
      tiempo_prom_entrega: 10,
      precio_promedio: 400,
      adelanto_entrega_proyecto: 3,
      retraso_entrega_proyecto: 1,
      anio: 2025,
      mes: 11,
      estacion_verano: 0,
      estacion_invierno: 1,
      estacion_primavera: 0,
      estacion_otoño: 0,
    };

    await predictConcreto(customInput);

    expect(mockedAxios.post).toHaveBeenCalledWith(
      "http://localhost:5000/predict",
      customInput,
      { headers: { "Content-Type": "application/json" } }
    );
  });

  it("debe tener headers Content-Type correcto", async () => {
    const mockResponse = { data: { predicted_value: 200 } };
    mockedAxios.post.mockResolvedValueOnce(mockResponse);

    await predictConcreto(mockInput);

    const callArgs = mockedAxios.post.mock.calls[0];
    expect(callArgs[2]?.headers?.["Content-Type"]).toBe("application/json");
  });

  it("debe manejar diferentes tipos de errores de API", async () => {
    mockedAxios.post.mockRejectedValueOnce(new Error("Connection timeout"));

    await expect(predictConcreto(mockInput)).rejects.toThrow(
      "No se pudo entrenar el modelo"
    );
  });

  it("debe retornar valores decimales correctamente", async () => {
    const mockResponse = { data: { predicted_value: 312.456789 } };
    mockedAxios.post.mockResolvedValueOnce(mockResponse);

    const result = await predictConcreto(mockInput);

    expect(result).toBe(312.456789);
  });
});
