import React from 'react';
import type { ClassificationResultData } from '../types';

interface ClassificationResultProps {
  result: ClassificationResultData | null;
}

const ClassificationResult: React.FC<ClassificationResultProps> = ({ result }) => {
  if (!result) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center bg-slate-50 rounded-lg p-8 text-center">
        <svg className="w-16 h-16 text-slate-400 mb-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
        </svg>
        <h3 className="text-lg font-semibold text-slate-700">Clasificación de Resultado HCG</h3>
        <p className="text-slate-500 mt-1">Complete los datos del paciente y presione "Analizar" para obtener una predicción.</p>
      </div>
    );
  }

  const isPositive = result.prediction === 'Positivo';
  const confidencePercentage = (result.confidence * 100).toFixed(1);

  return (
    <div className="w-full max-w-md mx-auto bg-white p-8 rounded-2xl shadow-lg border border-slate-200 text-center">
      <h2 className="text-lg font-medium text-slate-600 mb-2">Resultado de Clasificación</h2>
      <div
        className={`inline-flex items-center justify-center px-6 py-3 rounded-full text-4xl font-bold my-4 ${
          isPositive ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'
        }`}
      >
        {isPositive ? (
          <svg className="w-10 h-10 mr-3" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
        ) : (
          <svg className="w-10 h-10 mr-3" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        )}
        <span>{result.prediction}</span>
      </div>
      <div className="mt-6">
        <h3 className="text-sm font-medium text-slate-600 mb-2">Puntuación de Confianza del Modelo</h3>
        <div className="w-full bg-slate-200 rounded-full h-4 overflow-hidden">
          <div
            className={`h-4 rounded-full transition-all duration-500 ${isPositive ? 'bg-red-500' : 'bg-green-500'}`}
            style={{ width: `${confidencePercentage}%` }}
          />
        </div>
        <p className="text-right text-sm text-slate-500 mt-1">{confidencePercentage}%</p>
      </div>
       <p className="text-xs text-slate-400 mt-8">
        Este resultado es una predicción generada por un modelo de IA y no sustituye el diagnóstico clínico profesional.
      </p>
    </div>
  );
};

export default ClassificationResult;
