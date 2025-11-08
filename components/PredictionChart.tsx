import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import type { ChartData } from '../types';

interface PredictionChartProps {
  data: ChartData[];
  onGenerate: () => void;
  isLoading: boolean;
}

const PredictionChart: React.FC<PredictionChartProps> = ({ data, onGenerate, isLoading }) => {
  const maxCount = Math.max(
    ...data.map(d => d.historical || 0),
    ...data.map(d => d.forecast || 0),
    0
  );
  const yAxisDomain = [0, data.length > 0 ? Math.ceil((maxCount * 1.15) / 50) * 50 : 100];

  const CustomTooltip: React.FC<any> = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      const forecast = payload.find((p: any) => p.dataKey === 'forecast')?.value;
      const historical = payload.find((p: any) => p.dataKey === 'historical')?.value;
      
      return (
        <div className="bg-white p-3 rounded-lg shadow-lg border border-slate-200">
          <p className="font-bold text-slate-800">{`${label}`}</p>
          {forecast !== undefined && <p className="text-blue-600">{`Pronóstico: ${forecast} positivos`}</p>}
          {historical !== undefined && <p className="text-slate-500">{`Semana Anterior: ${historical} positivos`}</p>}
        </div>
      );
    }
    return null;
  };
  
  if (data.length === 0) {
    return (
       <div className="w-full h-full flex flex-col items-center justify-center bg-slate-50 rounded-lg p-8 text-center">
            <svg className="w-16 h-16 text-slate-400 mb-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
            </svg>
            <h3 className="text-lg font-semibold text-slate-700">Pronóstico Semanal vs. Histórico</h3>
            <p className="text-slate-500 mt-1 mb-6">Presione el botón para generar el pronóstico y compararlo con datos históricos.</p>
            <button
                onClick={onGenerate}
                disabled={isLoading}
                className="bg-blue-600 text-white font-bold py-2 px-5 rounded-lg hover:bg-blue-700 disabled:bg-slate-400 transition-all duration-200 flex items-center justify-center shadow-md"
            >
                 {isLoading ? (
                    <>
                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Generando...
                    </>
                ) : 'Generar Pronóstico'}
            </button>
        </div>
    )
  }

  return (
    <div className="w-full h-full flex flex-col">
       <h2 className="text-xl font-semibold text-slate-800 mb-4 text-center lg:text-left">Pronóstico Semanal vs. Histórico</h2>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={data}
          margin={{ top: 5, right: 20, left: -10, bottom: 5 }}
          barGap={4}
          barCategoryGap="20%"
        >
          <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
          <XAxis dataKey="name" tick={{ fill: '#475569', fontSize: 12 }} />
          <YAxis domain={yAxisDomain} tick={{ fill: '#475569', fontSize: 12 }} />
          <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(59, 130, 246, 0.1)' }} />
          <Legend verticalAlign="top" wrapperStyle={{ paddingBottom: '20px' }} />
          <Bar dataKey="historical" name="Semana Anterior" fill="#a0aec0" radius={[4, 4, 0, 0]} />
          <Bar dataKey="forecast" name="Pronóstico Semanal" fill="#3b82f6" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default PredictionChart;