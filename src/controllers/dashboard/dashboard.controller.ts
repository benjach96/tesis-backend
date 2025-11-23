import { Request, Response } from "express";
import { error, success } from "../../utils/response";
import { getAllDatasetItems } from "../../models/dataset/datasetItem.model";
import { group, sum } from "radash";
import { IDatasetDashboard } from "../../interfaces/dashboard";
import { format, add } from "date-fns";

const aggregateDatasetByDate = async (
  request: Request,
  response: Response,
  dateFormat: string,
  fieldName: keyof IDatasetDashboard,
  resultKey: string,
  precision?: number
) => {
  try {
    const { fechaInicio, fechaFin } = request.body;

    if (!fechaInicio || !fechaFin) {
      return errorValidationDateResponse(response);
    }

    const startDate = formatDateString(fechaInicio);
    const endDate = formatDateString(fechaFin);

    const items: IDatasetDashboard[] = await getAllDatasetItems(
      startDate,
      endDate
    );

    items.forEach(
      (item) => (item.fecha = format(new Date(item.fecha), dateFormat))
    );

    const groupedItems = group(items, (item) => item.fecha);
    const result = (
      Object.entries(groupedItems) as Array<[string, IDatasetDashboard[]]>
    ).map(([date, groupArray]) => {
      let total = sum(groupArray, (item: IDatasetDashboard) =>
        Number(item[fieldName])
      );

      if (precision !== undefined) {
        total = Number(total.toFixed(precision));
      }

      return { fecha: date, [resultKey]: total };
    });

    return response.json(
      success("Items del dataset obtenidos correctamente", result)
    );
  } catch (err) {
    return errorResponse(
      response,
      "Error al obtener los items del dataset",
      err
    );
  }
};

export const getAllConcretoPorDia = async (
  request: Request,
  response: Response
) => {
  return aggregateDatasetByDate(
    request,
    response,
    "dd/MM/yyyy",
    "concreto",
    "concreto"
  );
};

export const getAllCrecimientoMercadoPorMes = async (
  request: Request,
  response: Response
) => {
  return aggregateDatasetByDate(
    request,
    response,
    "MM/yyyy",
    "crecimiento_mercado",
    "crecimiento_mercado",
    2
  );
};

export const getAllTamanhoPromedioPorObraPorMes = async (
  request: Request,
  response: Response
) => {
  return aggregateDatasetByDate(
    request,
    response,
    "MM/yyyy",
    "tamanio_prom_obra",
    "tamanio_prom_obra",
    2
  );
};

const errorResponse = (response: Response, message: string, err: any) => {
  return response.status(500).json(error(message, err));
};

const errorValidationDateResponse = (response: Response) => {
  return response
    .status(400)
    .json(error("Parámetros 'fechaInicio' y 'fechaFin' son requeridos"));
};

const formatDateString = (date: Date): string => {
  return format(add(new Date(date), { days: 1 }), "yyyy-MM-dd").toString();
};
