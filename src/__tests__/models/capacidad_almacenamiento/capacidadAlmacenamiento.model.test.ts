import {
  createCapacidadAlmacenamiento,
  getCapacidadAlmacenamientoActual,
} from "../../../models/capacidad_almacenamiento/capacidadAlmacenamiento.model";
import * as materialDb from "../../../utils/materialDb";
import { RatioMaterial } from "../../../interfaces/materiales";

jest.mock("../../../utils/materialDb");

describe("CapacidadAlmacenamiento Model", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe("createCapacidadAlmacenamiento", () => {
    it("debe crear una capacidad de almacenamiento correctamente", async () => {
      const mockCapacidadData: RatioMaterial = {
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

      const expectedInsertId = 5;

      (materialDb.createMaterial as jest.Mock).mockResolvedValue(
        expectedInsertId
      );

      const result = await createCapacidadAlmacenamiento(mockCapacidadData);

      expect(materialDb.createMaterial).toHaveBeenCalledWith(
        "almacenamiento_material",
        mockCapacidadData
      );
      expect(result).toBe(expectedInsertId);
    });

    it("debe propagar errores de la capa de datos", async () => {
      const mockCapacidadData: RatioMaterial = {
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

      (materialDb.createMaterial as jest.Mock).mockRejectedValue(mockError);

      await expect(
        createCapacidadAlmacenamiento(mockCapacidadData)
      ).rejects.toThrow("Database connection failed");
    });

    it("debe llamar a createMaterial con la tabla correcta", async () => {
      const mockCapacidadData: RatioMaterial = {
        cemento: 50,
        arena_lavada: 75,
        piedra_humeda: 100,
        agua: 25,
        fibra: 5,
        aditivo: 2,
        alambre: 10,
        desmoldante: 8,
        distanciadores: 12,
        tralicho: 15,
        petroleo: 20,
        tecnopor: 18,
        transporte: 30,
      };

      (materialDb.createMaterial as jest.Mock).mockResolvedValue(1);

      await createCapacidadAlmacenamiento(mockCapacidadData);

      const callArgs = (materialDb.createMaterial as jest.Mock).mock.calls[0];
      expect(callArgs[0]).toBe("almacenamiento_material");
      expect(callArgs[1]).toEqual(mockCapacidadData);
    });
  });

  describe("getCapacidadAlmacenamientoActual", () => {
    it("debe obtener la última capacidad de almacenamiento correctamente", async () => {
      const mockCapacidadActual: RatioMaterial = {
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
        fecha_registro: new Date("2025-11-22"),
      };

      (materialDb.getLatestMaterial as jest.Mock).mockResolvedValue(
        mockCapacidadActual
      );

      const result = await getCapacidadAlmacenamientoActual();

      expect(materialDb.getLatestMaterial).toHaveBeenCalledWith(
        "almacenamiento_material"
      );
      expect(result).toEqual(mockCapacidadActual);
    });

    it("debe retornar null cuando no hay capacidad registrada", async () => {
      (materialDb.getLatestMaterial as jest.Mock).mockResolvedValue(null);

      const result = await getCapacidadAlmacenamientoActual();

      expect(materialDb.getLatestMaterial).toHaveBeenCalledWith(
        "almacenamiento_material"
      );
      expect(result).toBeNull();
    });

    it("debe propagar errores de la capa de datos", async () => {
      const mockError = new Error("Query execution failed");

      (materialDb.getLatestMaterial as jest.Mock).mockRejectedValue(mockError);

      await expect(getCapacidadAlmacenamientoActual()).rejects.toThrow(
        "Query execution failed"
      );
    });

    it("debe llamar a getLatestMaterial con la tabla correcta", async () => {
      (materialDb.getLatestMaterial as jest.Mock).mockResolvedValue(null);

      await getCapacidadAlmacenamientoActual();

      const callArgs = (materialDb.getLatestMaterial as jest.Mock).mock
        .calls[0];
      expect(callArgs[0]).toBe("almacenamiento_material");
    });

    it("debe retornar un objeto con todos los campos de RatioMaterial", async () => {
      const mockCapacidadCompleta: RatioMaterial = {
        id: 3,
        cemento: 120,
        arena_lavada: 180,
        piedra_humeda: 240,
        agua: 60,
        fibra: 12,
        aditivo: 6,
        alambre: 24,
        desmoldante: 18,
        distanciadores: 30,
        tralicho: 36,
        petroleo: 48,
        tecnopor: 42,
        transporte: 72,
        fecha_registro: new Date("2025-11-20"),
      };

      (materialDb.getLatestMaterial as jest.Mock).mockResolvedValue(
        mockCapacidadCompleta
      );

      const result = await getCapacidadAlmacenamientoActual();

      expect(result).toHaveProperty("id");
      expect(result).toHaveProperty("cemento");
      expect(result).toHaveProperty("arena_lavada");
      expect(result).toHaveProperty("piedra_humeda");
      expect(result).toHaveProperty("agua");
      expect(result).toHaveProperty("fibra");
      expect(result).toHaveProperty("aditivo");
      expect(result).toHaveProperty("alambre");
      expect(result).toHaveProperty("desmoldante");
      expect(result).toHaveProperty("distanciadores");
      expect(result).toHaveProperty("tralicho");
      expect(result).toHaveProperty("petroleo");
      expect(result).toHaveProperty("tecnopor");
      expect(result).toHaveProperty("transporte");
      expect(result).toHaveProperty("fecha_registro");
    });
  });
});
