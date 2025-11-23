export interface IMaterial {
  cemento: number;
  arena_lavada: number;
  piedra_humeda: number;
  agua: number;
  fibra: number;
  aditivo: number;
  alambre: number;
  desmoldante: number;
  distanciadores: number;
  tralicho: number;
  petroleo: number;
  tecnopor: number;
  transporte: number;
}

export interface RatioMaterial extends IMaterial {
  id?: number;
  fecha_registro?: Date;
}

export interface CapacidadAlmacenamiento extends IMaterial {
  id?: number;
}

export interface StockMaterial extends IMaterial {
  id?: number;
}
