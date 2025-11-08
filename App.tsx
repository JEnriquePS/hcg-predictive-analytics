import React, { useState, useCallback } from 'react';
import PredictionForm from './components/PredictionForm';
import PredictionChart from './components/PredictionChart';
import Header from './components/Header';
import ClassificationResult from './components/ClassificationResult';
import { ChartData, FormData, ClassificationResultData } from './types';
import { MARITAL_STATUSES, DISTRICTS, INSURANCES, DAYS_OF_WEEK, VISIT_REASONS } from './constants';

type AnalysisMode = 'classification' | 'forecasting';

const App: React.FC = () => {
  const [formData, setFormData] = useState<FormData>({
    age: 30,
    maritalStatus: MARITAL_STATUSES[0],
    district: DISTRICTS[10],
    insurance: INSURANCES[0],
    visitReason: VISIT_REASONS[0],
  });

  const [chartData, setChartData] = useState<ChartData[]>([]);
  const [classificationResult, setClassificationResult] = useState<ClassificationResultData | null>(null);
  const [mode, setMode] = useState<AnalysisMode>('classification');
  const [isClassificationLoading, setIsClassificationLoading] = useState(false);
  const [isForecastLoading, setIsForecastLoading] = useState(false);

  const simulateForecast = useCallback(() => {
    const baseHistorical = 130; // Average for last week
    const baseForecast = 150;   // Base prediction for this week

    const newChartData = DAYS_OF_WEEK.map((day, index) => {
        const historicalFluctuation = Math.random() * 30 - 15;
        const historicalWeekendModifier = (day === 'Sábado') ? 10 : 0;
        const historicalCount = baseHistorical + (index * 5) + historicalFluctuation + historicalWeekendModifier;

        const forecastFluctuation = Math.random() * 40 - 20;
        const forecastTrend = index * 15;
        const forecastWeekendModifier = (day === 'Sábado') ? 20 : 0;
        const forecastCount = baseForecast + forecastTrend + forecastFluctuation + forecastWeekendModifier;

        return {
            name: day,
            historical: Math.max(0, Math.round(historicalCount)),
            forecast: Math.max(0, Math.round(forecastCount)),
        };
    });
    setChartData(newChartData);
  }, []);

  const simulateClassification = useCallback(() => {
    const confidence = 0.65 + (formData.age / 100) + (Math.random() * 0.2);
    const result = {
      prediction: confidence > 0.78 ? 'Positivo' : 'Negativo',
      confidence: Math.min(0.99, confidence),
    };
    setClassificationResult(result);
  }, [formData.age]);

  const handleClassificationAnalysis = () => {
    setIsClassificationLoading(true);
    setTimeout(() => {
      simulateClassification();
      setIsClassificationLoading(false);
    }, 500);
  };

  const handleForecastGeneration = () => {
    setIsForecastLoading(true);
    setTimeout(() => {
        simulateForecast();
        setIsForecastLoading(false);
    }, 800);
  };

  const TabButton: React.FC<{ active: boolean; onClick: () => void; children: React.ReactNode }> = ({ active, onClick, children }) => (
    <button
      onClick={onClick}
      className={`px-4 py-2 text-sm font-semibold rounded-md transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 ${
        active ? 'bg-blue-600 text-white shadow-md' : 'text-slate-600 hover:bg-slate-200'
      }`}
    >
      {children}
    </button>
  );

  return (
    <div className="min-h-screen bg-slate-100 text-slate-800 flex flex-col">
      <Header />
      <main className="flex-grow p-4 sm:p-6 lg:p-8">
        <div className="max-w-7xl mx-auto">
            <header className="text-center mb-8">
                <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight">
                    Sistema de Analítica Predictiva HCG
                </h1>
                <p className="mt-2 text-slate-600 max-w-3xl mx-auto">
                    Utilice esta herramienta para la clasificación de resultados y el pronóstico de la demanda semanal.
                </p>
            </header>
            
            <div className="bg-white rounded-2xl shadow-xl p-6 sm:p-8 lg:p-10">
                <div className="flex justify-center mb-8">
                    <div className="flex space-x-2 bg-slate-100 p-1.5 rounded-lg">
                        <TabButton active={mode === 'classification'} onClick={() => setMode('classification')}>
                            Clasificación por Paciente
                        </TabButton>
                        <TabButton active={mode === 'forecasting'} onClick={() => setMode('forecasting')}>
                            Pronóstico Semanal
                        </TabButton>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
                    <div className="lg:col-span-4">
                        <PredictionForm 
                          formData={formData} 
                          setFormData={setFormData}
                          onSubmit={handleClassificationAnalysis}
                          isLoading={isClassificationLoading}
                          isDisabled={mode === 'forecasting'}
                        />
                    </div>
                    <div className="lg:col-span-8 min-h-[450px] flex items-center justify-center">
                        {mode === 'forecasting' ? (
                            <PredictionChart 
                                data={chartData} 
                                onGenerate={handleForecastGeneration}
                                isLoading={isForecastLoading}
                            />
                        ) : (
                            <ClassificationResult result={classificationResult} />
                        )}
                    </div>
                </div>
            </div>
        </div>
      </main>
       <footer className="text-center py-4 px-4 text-slate-500 text-sm">
        <p>&copy; {new Date().getFullYear()} Servicio de Analítica Clínica. Herramienta de uso interno.</p>
      </footer>
    </div>
  );
};

export default App;