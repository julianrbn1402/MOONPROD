import { PITS } from './constants';

export type Pit = typeof PITS[number];

export interface FormData {
  dateTime: string;
  pitLocation: Pit | '';
  unitLoader: string;
  distance: string;
  actualHD: string;
  loadingTime: string;
  travelTime: string;
}

export interface LogEntry extends FormData {
  id: string;
  planSpeed: number | null;
  actualSpeed: number | null;
  ctPlan: number | null;
  ctActual: number | null;
  kebutuhanHD: number | null;
  jumlahRitasi: number | null;
  matchFactor: number | null;
  prodtyLoader: number | null;
  prodtyHauler: number | null;
  planProdtyLoader: number | null;
  planProdtyHauler: number | null;
}