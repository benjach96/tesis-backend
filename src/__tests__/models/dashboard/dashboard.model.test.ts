import { getCapacidadAlmacenamientoActual } from "../../../models/dashboard/dashboard.model";
import * as materialDb from "../../../utils/materialDb";
import { RatioMaterial } from "../../../interfaces/materiales";

jest.mock("../../../utils/materialDb");

describe("Dashboard Model", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe("getCapacidadAlmacenamientoActual", () => {
    it("debe obtener la última capacidad de almacenamiento", async () => {
      const mockCapacidad: RatioMaterial = {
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
        mockCapacidad
      );

      const result = await getCapacidadAlmacenamientoActual();

      expect(materialDb.getLatestMaterial).toHaveBeenCalledWith(
        "almacenamiento_material"
      );
      expect(result).toEqual(mockCapacidad);
    });

    it("debe retornar null cuando no hay capacidad", async () => {
      (materialDb.getLatestMaterial as jest.Mock).mockResolvedValue(null);

      const result = await getCapacidadAlmacenamientoActual();

      expect(result).toBeNull();
    });

    it("debe propagar errores", async () => {
      const error = new Error("Database error");
      (materialDb.getLatestMaterial as jest.Mock).mockRejectedValue(error);

      await expect(getCapacidadAlmacenamientoActual()).rejects.toThrow(
        "Database error"
      );
    });
  });
});
