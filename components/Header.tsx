import React from 'react';

const RocketIcon = () => (
    <div className="w-16 h-16 rocket-container">
        <svg viewBox="0 0 38 38" className="rocket-body-animation">
            {/* Fins */}
            <path d="M13,25.5v4.8c0,1.1-0.9,2-2,2h-1.5c-1.1,0-2-0.9-2-2l0-9.4L13,25.5z" fill="#a8a29e"/>
            <path d="M25,25.5v4.8c0,1.1,0.9,2,2,2h1.5c1.1,0,2-0.9,2-2l0-9.4L25,25.5z" fill="#a8a29e" />
            {/* Rocket Body */}
            <path d="M22.5,32.3L22.5,32.3L15.5,32.3L15.5,32.3C14.1,32.3,13,31.2,13,29.8V12.9c0-0.7,0.3-1.4,0.8-1.9l4.2-4.2c0.5-0.5,1.2-0.8,1.9-0.8s1.4,0.3,1.9,0.8l4.2,4.2c0.5,0.5,0.8,1.2,0.8,1.9v16.9C25,31.2,23.9,32.3,22.5,32.3z" fill="#57534e"/>
            {/* Window */}
            <circle cx="19" cy="15" r="3" fill="#e7e5e4" stroke="#57534e" strokeWidth="0.5" />
        </svg>
        <svg viewBox="0 0 38 38" className="rocket-flame-animation">
            {/* Flame */}
            <path d="M15,32 l4-6 4,6 l-4,7 z" fill="#f59e0b" />
            <path d="M17,32 l2-4 2,4 l-2,5 z" fill="#fbbf24" />
        </svg>
    </div>
);


const Header: React.FC = () => {
  return (
    <header className="mb-8 text-center pb-4">
      <div className="flex flex-col items-center justify-center space-y-4">
        <RocketIcon />
        <div>
          <h1 className="font-exo text-4xl sm:text-5xl font-bold tracking-wider animated-gradient-text">
            Si Pintar
          </h1>
          <p className="text-sm sm:text-base text-stone-600 tracking-wider -mt-1">
            Sistem Pemantauan Alat Tambang Real-time
          </p>
        </div>
      </div>
    </header>
  );
};

export default Header;