import {
  createStockMaterial,
  getStockMaterialActual,
} from "../../../models/stock_material/stockMaterial.model";
import * as materialDb from "../../../utils/materialDb";
import { StockMaterial } from "../../../interfaces/materiales";

jest.mock("../../../utils/materialDb");

describe("StockMaterial Model", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe("createStockMaterial", () => {
    it("debe crear un stock de material correctamente", async () => {
      const mockStockData: StockMaterial = {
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

      const expectedInsertId = 3;

      (materialDb.createMaterial as jest.Mock).mockResolvedValue(
        expectedInsertId
      );

      const result = await createStockMaterial(mockStockData);

      expect(materialDb.createMaterial).toHaveBeenCalledWith(
        "stock_material",
        mockStockData
      );
      expect(result).toBe(expectedInsertId);
    });

    it("debe propagar errores de base de datos", async () => {
      const mockStockData: StockMaterial = {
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

      const error = new Error("Connection failed");
      (materialDb.createMaterial as jest.Mock).mockRejectedValue(error);

      await expect(createStockMaterial(mockStockData)).rejects.toThrow(
        "Connection failed"
      );
    });

    it("debe llamar a createMaterial con la tabla correcta", async () => {
      const mockStockData: StockMaterial = {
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

      await createStockMaterial(mockStockData);

      const callArgs = (materialDb.createMaterial as jest.Mock).mock.calls[0];
      expect(callArgs[0]).toBe("stock_material");
      expect(callArgs[1]).toEqual(mockStockData);
    });
  });

  describe("getStockMaterialActual", () => {
    it("debe obtener el stock de material actual", async () => {
      const mockStockActual: StockMaterial = {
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

      (materialDb.getLatestMaterial as jest.Mock).mockResolvedValue(
        mockStockActual
      );

      const result = await getStockMaterialActual();

      expect(materialDb.getLatestMaterial).toHaveBeenCalledWith(
        "stock_material"
      );
      expect(result).toEqual(mockStockActual);
    });

    it("debe retornar null cuando no hay stock registrado", async () => {
      (materialDb.getLatestMaterial as jest.Mock).mockResolvedValue(null);

      const result = await getStockMaterialActual();

      expect(result).toBeNull();
    });

    it("debe propagar errores de consulta", async () => {
      const error = new Error("Query failed");
      (materialDb.getLatestMaterial as jest.Mock).mockRejectedValue(error);

      await expect(getStockMaterialActual()).rejects.toThrow("Query failed");
    });

    it("debe retornar un objeto con todos los campos", async () => {
      const mockStockCompleto: StockMaterial = {
        id: 2,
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
      };

      (materialDb.getLatestMaterial as jest.Mock).mockResolvedValue(
        mockStockCompleto
      );

      const result = await getStockMaterialActual();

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
    });
  });
});
