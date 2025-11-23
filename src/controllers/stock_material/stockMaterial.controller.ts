import { Request, Response } from "express";

import { error, success } from "../../utils/response";
import { StockMaterial } from "../../interfaces/materiales";
import {
  createStockMaterial,
  getStockMaterialActual,
} from "../../models/stock_material/stockMaterial.model";

export const registrarStockMaterial = async (req: Request, res: Response) => {
  try {
    const stockMaterialData: StockMaterial = req.body;
    const newStockMaterialId = await createStockMaterial(stockMaterialData);
    return res.json(
      success("Stock de material registrado correctamente", newStockMaterialId)
    );
  } catch (err) {
    return res
      .status(500)
      .json(error("Error al registrar el stock de material", err));
  }
};

export const lastStockMaterial = async (req: Request, res: Response) => {
  try {
    const stockMaterial = await getStockMaterialActual();
    return res.json(
      success("Último stock de material obtenido correctamente", stockMaterial)
    );
  } catch (err) {
    return res
      .status(500)
      .json(error("Error al obtener el último stock de material", err));
  }
};
