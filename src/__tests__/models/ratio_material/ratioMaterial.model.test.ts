import {
  getListAllRatiosMaterial,
  getRatioActual,
  createRatioMaterial,
} from "../../../models/ratio_material/ratioMaterial.model";
import * as materialDb from "../../../utils/materialDb";
import { RatioMaterial } from "../../../interfaces/materiales";

jest.mock("../../../utils/materialDb");

describe("RatioMaterial Model", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe("getListAllRatiosMaterial", () => {
    it("debe obtener todos los ratios de material", async () => {
      const mockRatios: RatioMaterial[] = [
        {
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
        },
        {
          id: 2,
          cemento: 110,
          arena_lavada: 160,
          piedra_humeda: 210,
          agua: 55,
          fibra: 11,
          aditivo: 6,
          alambre: 21,
          desmoldante: 16,
          distanciadores: 26,
          tralicho: 31,
          petroleo: 41,
          tecnopor: 36,
          transporte: 61,
        },
      ];

      (materialDb.getAllMaterials as jest.Mock).mockResolvedValue(mockRatios);

      const result = await getListAllRatiosMaterial();

      expect(materialDb.getAllMaterials).toHaveBeenCalledWith("ratio_material");
      expect(result).toEqual(mockRatios);
      expect(result.length).toBe(2);
    });

    it("debe retornar array vacío cuando no hay ratios", async () => {
      (materialDb.getAllMaterials as jest.Mock).mockResolvedValue([]);

      const result = await getListAllRatiosMaterial();

      expect(result).toEqual([]);
    });

    it("debe propagar errores de base de datos", async () => {
      const error = new Error("Query error");
      (materialDb.getAllMaterials as jest.Mock).mockRejectedValue(error);

      await expect(getListAllRatiosMaterial()).rejects.toThrow("Query error");
    });
  });

  describe("getRatioActual", () => {
    it("debe obtener el ratio actual más reciente", async () => {
      const mockRatio: RatioMaterial = {
        id: 5,
        cemento: 105,
        arena_lavada: 155,
        piedra_humeda: 205,
        agua: 52,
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

      (materialDb.getLatestMaterial as jest.Mock).mockResolvedValue(mockRatio);

      const result = await getRatioActual();

      expect(materialDb.getLatestMaterial).toHaveBeenCalledWith(
        "ratio_material"
      );
      expect(result).toEqual(mockRatio);
    });

    it("debe retornar null cuando no hay ratios registrados", async () => {
      (materialDb.getLatestMaterial as jest.Mock).mockResolvedValue(null);

      const result = await getRatioActual();

      expect(result).toBeNull();
    });

    it("debe propagar errores de consulta", async () => {
      const error = new Error("Database error");
      (materialDb.getLatestMaterial as jest.Mock).mockRejectedValue(error);

      await expect(getRatioActual()).rejects.toThrow("Database error");
    });
  });

  describe("createRatioMaterial", () => {
    it("debe crear un nuevo ratio de material", async () => {
      const mockRatio: RatioMaterial = {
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

      const expectedInsertId = 10;

      (materialDb.createMaterial as jest.Mock).mockResolvedValue(
        expectedInsertId
      );

      const result = await createRatioMaterial(mockRatio);

      expect(materialDb.createMaterial).toHaveBeenCalledWith(
        "ratio_material",
        mockRatio
      );
      expect(result).toBe(expectedInsertId);
    });

    it("debe propagar errores de inserción", async () => {
      const mockRatio: RatioMaterial = {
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

      const error = new Error("Insert failed");
      (materialDb.createMaterial as jest.Mock).mockRejectedValue(error);

      await expect(createRatioMaterial(mockRatio)).rejects.toThrow(
        "Insert failed"
      );
    });
  });
});
