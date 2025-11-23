import { RatioMaterial } from "../../interfaces/materiales";
import { createMaterial, getLatestMaterial } from "../../utils/materialDb";

const TABLE_NAME = "almacenamiento_material";

export const createCapacidadAlmacenamiento = async (
  ratioMaterial: RatioMaterial
): Promise<number> => {
  return createMaterial(TABLE_NAME, ratioMaterial);
};

export const getCapacidadAlmacenamientoActual =
  async (): Promise<RatioMaterial | null> => {
    return getLatestMaterial<RatioMaterial>(TABLE_NAME);
  };
