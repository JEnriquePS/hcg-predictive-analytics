import React from 'react';
import type { FormData } from '../types';
import { MARITAL_STATUSES, DISTRICTS, INSURANCES, VISIT_REASONS } from '../constants';

interface PredictionFormProps {
  formData: FormData;
  setFormData: React.Dispatch<React.SetStateAction<FormData>>;
  onSubmit: () => void;
  isLoading: boolean;
  isDisabled: boolean;
}

const InputGroup: React.FC<{ label: string; icon: React.ReactNode; children: React.ReactNode }> = ({ label, icon, children }) => (
  <div>
    <label className="flex items-center text-sm font-medium text-slate-700 mb-1.5">
      {icon}
      <span className="ml-2">{label}</span>
    </label>
    {children}
  </div>
);

const StyledSelect: React.FC<React.SelectHTMLAttributes<HTMLSelectElement> & { options: string[] }> = ({ options, ...props }) => (
  <select
    {...props}
    className="w-full bg-white border border-slate-300 rounded-md shadow-sm py-2 px-3 text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-150 ease-in-out disabled:bg-slate-200 disabled:cursor-not-allowed"
  >
    {options.map((option) => (
      <option key={option} value={option}>
        {option}
      </option>
    ))}
  </select>
);

const PredictionForm: React.FC<PredictionFormProps> = ({ formData, setFormData, onSubmit, isLoading, isDisabled }) => {
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === 'age' ? parseInt(value, 10) : value,
    }));
  };

  const iconClasses = "w-5 h-5 text-slate-500";

  return (
    <div className={`bg-slate-50 p-6 rounded-lg border border-slate-200 h-full flex flex-col transition-opacity duration-300 ${isDisabled ? 'opacity-50 cursor-not-allowed' : ''}`}>
      <h2 className="text-xl font-semibold text-slate-800 mb-6">Parámetros de Análisis</h2>
      <div className="space-y-5 flex-grow">
        <InputGroup label="Edad del Paciente" icon={
          <svg xmlns="http://www.w3.org/2000/svg" className={iconClasses} viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
          </svg>
        }>
          <input
            type="number"
            name="age"
            value={formData.age}
            onChange={handleInputChange}
            min="15"
            max="60"
            disabled={isDisabled}
            className="w-full bg-white border border-slate-300 rounded-md shadow-sm py-2 px-3 text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-150 ease-in-out disabled:bg-slate-200 disabled:cursor-not-allowed"
          />
        </InputGroup>
        <InputGroup label="Estado Civil" icon={
          <svg xmlns="http://www.w3.org/2000/svg" className={iconClasses} viewBox="0 0 20 20" fill="currentColor">
            <path d="M9 6a3 3 0 11-6 0 3 3 0 016 0zM17 6a3 3 0 11-6 0 3 3 0 016 0zM12.93 17c.046-.327.07-.66.07-1a6.97 6.97 0 00-1.5-4.33A5 5 0 0119 16v1h-6.07zM6 11a5 5 0 015 5v1H1v-1a5 5 0 015-5z" />
          </svg>
        }>
          <StyledSelect
            name="maritalStatus"
            value={formData.maritalStatus}
            onChange={handleInputChange}
            options={MARITAL_STATUSES}
            disabled={isDisabled}
          />
        </InputGroup>
        <InputGroup label="Distrito de Residencia" icon={
           <svg xmlns="http://www.w3.org/2000/svg" className={iconClasses} viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
          </svg>
        }>
          <StyledSelect
            name="district"
            value={formData.district}
            onChange={handleInputChange}
            options={DISTRICTS}
            disabled={isDisabled}
          />
        </InputGroup>
        <InputGroup label="Aseguradora" icon={
          <svg xmlns="http://www.w3.org/2000/svg" className={iconClasses} viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M10 1.944A11.954 11.954 0 012.166 5.052A11.954 11.954 0 0110 18.056a11.954 11.954 0 017.834-12.998A11.954 11.954 0 0110 1.944zM8.5 6a1.5 1.5 0 113 0v2.5a1.5 1.5 0 11-3 0V6zM10 14a1 1 0 100-2 1 1 0 000 2z" clipRule="evenodd" />
          </svg>
        }>
          <StyledSelect
            name="insurance"
            value={formData.insurance}
            onChange={handleInputChange}
            options={INSURANCES}
            disabled={isDisabled}
          />
        </InputGroup>
         <InputGroup label="Motivo de Visita" icon={
          <svg xmlns="http://www.w3.org/2000/svg" className={iconClasses} viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
          </svg>
        }>
          <StyledSelect
            name="visitReason"
            value={formData.visitReason}
            onChange={handleInputChange}
            options={VISIT_REASONS}
            disabled={isDisabled}
          />
        </InputGroup>
      </div>
       <div className="mt-8">
        <button
          onClick={onSubmit}
          disabled={isLoading || isDisabled}
          className="w-full bg-blue-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-blue-700 disabled:bg-slate-400 transition-all duration-200 flex items-center justify-center shadow-lg disabled:cursor-not-allowed"
        >
          {isLoading ? (
            <>
              <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Analizando...
            </>
          ) : 'Analizar Clasificación'}
        </button>
      </div>
    </div>
  );
};

export default PredictionForm;