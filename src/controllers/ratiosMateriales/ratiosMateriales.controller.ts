import { Request, Response } from "express";
import {
  createRatioMaterial,
  getListAllRatiosMaterial,
  getRatioActual,
} from "../../models/ratio_material/ratioMaterial.model";
import { error, success } from "../../utils/response";
import { RatioMaterial } from "../../interfaces/materiales";

export const registrarRatioMaterial = async (req: Request, res: Response) => {
  try {
    const ratioMaterialData: RatioMaterial = req.body;
    const newRatioId = await createRatioMaterial(ratioMaterialData);
    return res.json(
      success("Ratio de material registrado correctamente", newRatioId)
    );
  } catch (err) {
    return res
      .status(500)
      .json(error("Error al registrar el ratio de material", err));
  }
};

export const listAllRatioMateriales = async (req: Request, res: Response) => {
  try {
    const ratios = await getListAllRatiosMaterial();
    return res
      .status(200)
      .json(success("Ratios de materiales obtenidos correctamente", ratios));
  } catch (err) {
    return res
      .status(500)
      .json(error("Error al obtener los ratios de materiales", err));
  }
};

export const lastRatioMaterial = async (req: Request, res: Response) => {
  try {
    const ratio = await getRatioActual();
    return res
      .status(200)
      .json(success("Último ratio de material obtenido correctamente", ratio));
  } catch (err) {
    return res
      .status(500)
      .json(error("Error al obtener el último ratio de material", err));
  }
};
