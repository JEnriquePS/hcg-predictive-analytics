export interface FormData {
  age: number;
  maritalStatus: string;
  district: string;
  insurance: string;
  visitReason: string;
}

export interface ChartData {
  name: string;
  historical?: number;
  forecast?: number;
}

export interface ClassificationResultData {
  prediction: 'Positivo' | 'Negativo';
  confidence: number;
}