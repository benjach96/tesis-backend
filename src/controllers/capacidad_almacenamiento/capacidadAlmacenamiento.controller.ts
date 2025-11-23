import { Request, Response } from "express";

import { error, success } from "../../utils/response";
import { CapacidadAlmacenamiento } from "../../interfaces/materiales";
import {
  createCapacidadAlmacenamiento,
  getCapacidadAlmacenamientoActual,
} from "../../models/capacidad_almacenamiento/capacidadAlmacenamiento.model";

export const registrarCapacidadAlmacenamiento = async (
  req: Request,
  res: Response
) => {
  try {
    const capacidadAlmacenamientoData: CapacidadAlmacenamiento = req.body;
    const newCapacidadId = await createCapacidadAlmacenamiento(
      capacidadAlmacenamientoData
    );
    return res.json(
      success(
        "Capacidad de almacenamiento registrada correctamente",
        newCapacidadId
      )
    );
  } catch (err) {
    return res
      .status(500)
      .json(error("Error al registrar la capacidad de almacenamiento", err));
  }
};

export const lastCapacidadAlmacenamiento = async (
  req: Request,
  res: Response
) => {
  try {
    const capacidad = await getCapacidadAlmacenamientoActual();
    return res.json(
      success(
        "Última capacidad de almacenamiento obtenida correctamente",
        capacidad
      )
    );
  } catch (err) {
    return res
      .status(500)
      .json(
        error("Error al obtener la última capacidad de almacenamiento", err)
      );
  }
};
