
import React from 'react';
import Header from './components/Header';
import ProductionForm from './components/ProductionForm';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-900 text-gray-200 flex flex-col items-center p-4 sm:p-6 lg:p-8">
      <div className="w-full max-w-2xl">
        <Header />
        <main>
          <ProductionForm />
        </main>
      </div>
    </div>
  );
};

export default App;
