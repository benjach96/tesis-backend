import { RatioMaterial } from "../../interfaces/materiales";
import {
  createMaterial,
  getLatestMaterial,
  getAllMaterials,
} from "../../utils/materialDb";

const TABLE_NAME = "ratio_material";

export const getListAllRatiosMaterial = async (): Promise<RatioMaterial[]> => {
  return getAllMaterials<RatioMaterial>(TABLE_NAME);
};

export const getRatioActual = async (): Promise<RatioMaterial | null> => {
  return getLatestMaterial<RatioMaterial>(TABLE_NAME);
};

export const createRatioMaterial = async (
  ratioMaterial: RatioMaterial
): Promise<number> => {
  return createMaterial(TABLE_NAME, ratioMaterial);
};
