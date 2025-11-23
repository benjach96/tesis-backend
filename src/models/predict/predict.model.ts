import axios from "axios";
export interface PredictionInput {
  crecimiento_mercado: number;
  variabilidad_cemento: number;
  variabilidad_agregados: number;
  fecha: string;
  estacion: string;
  nro_clientes: number;
  cant_proyectos_total: number;
  tamanio_prom_obra: number;
  tiempo_prom_obra: number;
  tiempo_prom_entrega: number;
  precio_promedio: number;
  adelanto_entrega_proyecto: number;
  retraso_entrega_proyecto: number;
  anio: number;
  mes: number;
  estacion_verano: number;
  estacion_invierno: number;
  estacion_primavera: number;
  estacion_otoño: number;
}

const ML_API_URL = process.env.ML_API_URL || "";

export const predictConcreto = async (
  input: PredictionInput
): Promise<number> => {
  try {
    const response = await axios.post(`${ML_API_URL}/predict`, input, {
      headers: {
        "Content-Type": "application/json",
      },
    });
    return response.data.predicted_value;
  } catch {
    throw new Error("No se pudo entrenar el modelo");
  }
};
