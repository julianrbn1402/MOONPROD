import React from 'react';

const CoalIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-yellow-400" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM7 5a1 1 0 011-1h4a1 1 0 110 2H8a1 1 0 01-1-1zm1 5a1 1 0 000 2h3a1 1 0 100-2H8z" clipRule="evenodd" />
        <path d="M5.5 9.5a1.5 1.5 0 100-3 1.5 1.5 0 000 3zM12 11a1 1 0 100 2h1a1 1 0 100-2h-1z" />
    </svg>
);


const Header: React.FC = () => {
  return (
    <header className="mb-8 text-center border-b-2 border-yellow-500 pb-4">
      <div className="flex items-center justify-center space-x-4">
        <CoalIcon />
        <h1 className="text-4xl sm:text-5xl font-bold text-white tracking-wider" style={{ fontFamily: "'Orbitron', sans-serif" }}>
          MOONPROD
        </h1>
      </div>
    </header>
  );
};

export default Header;
