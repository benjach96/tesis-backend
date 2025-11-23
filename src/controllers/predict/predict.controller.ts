import { Request, Response } from "express";
import {
  predictConcreto,
  PredictionInput,
} from "../../models/predict/predict.model";
import { error, success } from "../../utils/response";
import { getRatioActual } from "../../models/ratio_material/ratioMaterial.model";

export const predictConcretoHandler = async (req: Request, res: Response) => {
  try {
    const input: PredictionInput = req.body;

    const requiredFields = [
      "crecimiento_mercado",
      "variabilidad_cemento",
      "variabilidad_agregados",
      "fecha",
      "estacion",
      "nro_clientes",
      "cant_proyectos_total",
      "tamanio_prom_obra",
      "tiempo_prom_obra",
      "tiempo_prom_entrega",
      "precio_promedio",
      "adelanto_entrega_proyecto",
      "retraso_entrega_proyecto",
    ];

    for (const field of requiredFields) {
      if (input[field as keyof PredictionInput] === undefined) {
        return res.status(400).json(error(`Campo faltante:`, field));
      }
    }
    input.anio = new Date(input.fecha).getFullYear();
    input.mes = new Date(input.fecha).getMonth() + 1;

    input.estacion_verano = input.estacion === "verano" ? 1 : 0;
    input.estacion_invierno = input.estacion === "invierno" ? 1 : 0;
    input.estacion_primavera = input.estacion === "primavera" ? 1 : 0;
    input.estacion_otoño = input.estacion === "otoño" ? 1 : 0;

    const predictedValue = await predictConcreto(input);
    const lastRatioMaterials = await getRatioActual();

    return res.status(200).json(
      success("Predicción generada correctamente", {
        concreto: predictedValue.toFixed(2),
        materiales: [
          {
            label: "Cemento",
            cant: (predictedValue * (lastRatioMaterials?.cemento ?? 0)).toFixed(
              2
            ),
            unid: "KG",
            color: "#FF6384",
          },
          {
            label: "Arena Lavada",
            cant: (
              predictedValue * (lastRatioMaterials?.arena_lavada ?? 0)
            ).toFixed(2),
            unid: "KG",
            color: "#36A2EB",
          },
          {
            label: "Piedra Húmeda",
            cant: (
              predictedValue * (lastRatioMaterials?.piedra_humeda ?? 0)
            ).toFixed(2),
            unid: "KG",
            color: "#FFCE56",
          },
          {
            label: "Agua",
            cant: (predictedValue * (lastRatioMaterials?.agua ?? 0)).toFixed(2),
            unid: "L",
            color: "#4BC0C0",
          },
          {
            label: "Fibra",
            cant: (predictedValue * (lastRatioMaterials?.fibra ?? 0)).toFixed(
              2
            ),
            unid: "KG",
            color: "#9966FF",
          },
          {
            label: "Aditivo",
            cant: (predictedValue * (lastRatioMaterials?.aditivo ?? 0)).toFixed(
              2
            ),
            unid: "KG",
            color: "#FF9F40",
          },
          {
            label: "Alambre",
            cant: (predictedValue * (lastRatioMaterials?.alambre ?? 0)).toFixed(
              2
            ),
            unid: "KG",
            color: "#C9CBCF",
          },
          {
            label: "Desmoldante",
            cant: (
              predictedValue * (lastRatioMaterials?.desmoldante ?? 0)
            ).toFixed(2),
            unid: "KG",
            color: "#8B0000",
          },
          {
            label: "Distanciadores",
            cant: (
              predictedValue * (lastRatioMaterials?.distanciadores ?? 0)
            ).toFixed(2),
            unid: "Unid.",
            color: "#00FF00",
          },
          {
            label: "Tralicho",
            cant: (
              predictedValue * (lastRatioMaterials?.tralicho ?? 0)
            ).toFixed(2),
            unid: "KG",
            color: "#00008B",
          },
          {
            label: "Petróleo",
            cant: (
              predictedValue * (lastRatioMaterials?.petroleo ?? 0)
            ).toFixed(2),
            unid: "L",
            color: "#FFD700",
          },
          {
            label: "Tecnopor",
            cant: (
              predictedValue * (lastRatioMaterials?.tecnopor ?? 0)
            ).toFixed(2),
            unid: "Unid.",
            color: "#FF00FF",
          },
          {
            label: "Transporte",
            cant: (
              predictedValue * (lastRatioMaterials?.transporte ?? 0)
            ).toFixed(2),
            unid: "Cam.",
            color: "#808000",
          },
        ],
      })
    );
  } catch (err) {
    return res.status(500).json(error("Error al generar la predicción", err));
  }
};
