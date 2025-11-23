import { RatioMaterial } from "../../interfaces/materiales";
import { getLatestMaterial } from "../../utils/materialDb";

const TABLE_NAME = "almacenamiento_material";

export const getCapacidadAlmacenamientoActual =
  async (): Promise<RatioMaterial | null> => {
    return getLatestMaterial<RatioMaterial>(TABLE_NAME);
  };
