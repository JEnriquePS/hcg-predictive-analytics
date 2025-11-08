import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="bg-white shadow-md sticky top-0 z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <div className="flex-shrink-0">
               <svg className="h-8 w-8 text-blue-600" width="24" height="24" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" fill="none" strokeLinecap="round" strokeLinejoin="round">
                <path stroke="none" d="M0 0h24v24H0z"/>
                <path d="M3 12h4l3 8l4-16l3 8h4" />
              </svg>
            </div>
            <div className="ml-3">
              <h1 className="text-lg font-bold text-slate-800 tracking-tight">Clínica La Luz | Analítica Predictiva</h1>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
