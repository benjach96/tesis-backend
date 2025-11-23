import { getConnection } from "../../config/db";
import { IMaterial } from "../../interfaces/materiales";
import {
  createMaterial,
  getAllMaterials,
  getLatestMaterial,
} from "../../utils/materialDb";

jest.mock("../../config/db");

describe("MaterialDb Utilities", () => {
  let mockConnection: any;

  beforeEach(() => {
    jest.clearAllMocks();
    mockConnection = {
      query: jest.fn(),
    };
    (getConnection as jest.Mock).mockResolvedValue(mockConnection);
  });

  describe("createMaterial", () => {
    it("debe insertar material correctamente", async () => {
      const mockMaterial: IMaterial = {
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

      const expectedInsertId = 5;

      mockConnection.query.mockResolvedValue([{ insertId: expectedInsertId }]);

      const result = await createMaterial("test_table", mockMaterial);

      expect(getConnection).toHaveBeenCalled();
      expect(mockConnection.query).toHaveBeenCalled();
      expect(result).toBe(expectedInsertId);
    });

    it("debe construir INSERT con tabla correcta", async () => {
      const mockMaterial: IMaterial = {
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

      mockConnection.query.mockResolvedValue([{ insertId: 1 }]);

      await createMaterial("ratio_material", mockMaterial);

      const callArgs = mockConnection.query.mock.calls[0];
      expect(callArgs[0]).toContain("INSERT INTO ratio_material");
    });

    it("debe pasar todos los campos del material", async () => {
      const mockMaterial: IMaterial = {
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

      mockConnection.query.mockResolvedValue([{ insertId: 1 }]);

      await createMaterial("test_table", mockMaterial);

      const callArgs = mockConnection.query.mock.calls[0];
      const values = callArgs[1];

      expect(values[0]).toBe(0.35); // cemento
      expect(values[1]).toBe(0.75); // arena_lavada
      expect(values[2]).toBe(0.85); // piedra_humeda
    });

    it("debe agregar fecha_registro como nueva fecha", async () => {
      const mockMaterial: IMaterial = {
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

      mockConnection.query.mockResolvedValue([{ insertId: 1 }]);

      const beforeCall = new Date();
      await createMaterial("test_table", mockMaterial);
      const afterCall = new Date();

      const callArgs = mockConnection.query.mock.calls[0];
      const values = callArgs[1];
      const dateInserted = values[13]; // fecha_registro es el último parámetro

      expect(dateInserted).toBeInstanceOf(Date);
      expect(dateInserted.getTime()).toBeGreaterThanOrEqual(
        beforeCall.getTime()
      );
      expect(dateInserted.getTime()).toBeLessThanOrEqual(afterCall.getTime());
    });

    it("debe propagar errores de inserción", async () => {
      const mockMaterial: IMaterial = {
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

      const error = new Error("Connection error");
      mockConnection.query.mockRejectedValue(error);

      await expect(createMaterial("test_table", mockMaterial)).rejects.toThrow(
        "Connection error"
      );
    });
  });

  describe("getLatestMaterial", () => {
    it("debe obtener el material más reciente", async () => {
      const mockMaterial = {
        id: 1,
        cemento: 0.35,
        arena_lavada: 0.75,
      };

      mockConnection.query.mockResolvedValue([[mockMaterial]]);

      const result = await getLatestMaterial("test_table");

      expect(getConnection).toHaveBeenCalled();
      expect(mockConnection.query).toHaveBeenCalled();
      expect(result).toEqual(mockMaterial);
    });

    it("debe retornar null cuando no hay registros", async () => {
      mockConnection.query.mockResolvedValue([[]]);

      const result = await getLatestMaterial("test_table");

      expect(result).toBeNull();
    });

    it("debe construir SELECT correcto", async () => {
      mockConnection.query.mockResolvedValue([[]]);

      await getLatestMaterial("ratio_material");

      const callArgs = mockConnection.query.mock.calls[0];
      expect(callArgs[0]).toContain("SELECT * FROM ratio_material");
      expect(callArgs[0]).toContain("ORDER BY id DESC LIMIT 1");
    });

    it("debe retornar objeto tipado correctamente", async () => {
      interface CustomMaterial {
        id: number;
        name: string;
      }

      const mockMaterial: CustomMaterial = { id: 1, name: "Test" };

      mockConnection.query.mockResolvedValue([[mockMaterial]]);

      const result = await getLatestMaterial<CustomMaterial>("test_table");

      expect(result?.id).toBe(1);
      expect(result?.name).toBe("Test");
    });

    it("debe propagar errores de consulta", async () => {
      const error = new Error("Query failed");
      mockConnection.query.mockRejectedValue(error);

      await expect(getLatestMaterial("test_table")).rejects.toThrow(
        "Query failed"
      );
    });
  });

  describe("getAllMaterials", () => {
    it("debe obtener todos los materiales", async () => {
      const mockMaterials = [
        { id: 1, cemento: 0.35 },
        { id: 2, cemento: 0.4 },
        { id: 3, cemento: 0.3 },
      ];

      mockConnection.query.mockResolvedValue([mockMaterials]);

      const result = await getAllMaterials("test_table");

      expect(result).toEqual(mockMaterials);
      expect(result.length).toBe(3);
    });

    it("debe retornar array vacío cuando no hay registros", async () => {
      mockConnection.query.mockResolvedValue([[]]);

      const result = await getAllMaterials("test_table");

      expect(Array.isArray(result)).toBe(true);
      expect(result.length).toBe(0);
    });

    it("debe construir SELECT correcto", async () => {
      mockConnection.query.mockResolvedValue([[]]);

      await getAllMaterials("stock_material");

      const callArgs = mockConnection.query.mock.calls[0];
      expect(callArgs[0]).toContain("SELECT * FROM stock_material");
      expect(callArgs[0]).toContain("ORDER BY id DESC");
    });

    it("debe retornar múltiples registros tipados", async () => {
      interface TypedMaterial {
        id: number;
        value: number;
      }

      const mockMaterials: TypedMaterial[] = [
        { id: 1, value: 100 },
        { id: 2, value: 200 },
      ];

      mockConnection.query.mockResolvedValue([mockMaterials]);

      const result = await getAllMaterials<TypedMaterial>("test_table");

      expect(result[0].value).toBe(100);
      expect(result[1].value).toBe(200);
    });

    it("debe propagar errores de consulta", async () => {
      const error = new Error("Database error");
      mockConnection.query.mockRejectedValue(error);

      await expect(getAllMaterials("test_table")).rejects.toThrow(
        "Database error"
      );
    });

    it("debe retornar registros en orden DESC por ID", async () => {
      const mockMaterials = [
        { id: 3, value: 300 },
        { id: 2, value: 200 },
        { id: 1, value: 100 },
      ];

      mockConnection.query.mockResolvedValue([mockMaterials]);

      const result = await getAllMaterials<{ id: number; value: number }>(
        "test_table"
      );

      expect(result[0].id).toBe(3);
      expect(result[1].id).toBe(2);
      expect(result[2].id).toBe(1);
    });
  });
});
