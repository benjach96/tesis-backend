import { StockMaterial } from "../../interfaces/materiales";
import { createMaterial, getLatestMaterial } from "../../utils/materialDb";

const TABLE_NAME = "stock_material";

export const createStockMaterial = async (
  stockMaterial: StockMaterial
): Promise<number> => {
  return createMaterial(TABLE_NAME, stockMaterial);
};

export const getStockMaterialActual =
  async (): Promise<StockMaterial | null> => {
    return getLatestMaterial<StockMaterial>(TABLE_NAME);
  };
