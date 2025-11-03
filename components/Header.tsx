import React from 'react';

const GraduationCapIcon = () => (
    <div className="w-16 h-16 cap-container">
        <svg viewBox="0 0 100 100" className="cap-bob-animation">
            {/* Mortarboard (top square part) */}
            <path d="M5 40 L50 25 L95 40 L50 55 Z" fill="#57534e"/>

            {/* Skullcap part */}
            <path d="M20 42 C 20 62, 80 62, 80 42 C 80 40, 20 40, 20 42 Z" fill="#57534e"/>

            {/* Tassel swinging part */}
            <g className="tassel-swing-animation">
                {/* Button on top */}
                <circle cx="50" cy="25" r="4" fill="#a8a29e" />
                {/* Tassel string */}
                <path d="M50 25 L50 45" stroke="#fbbf24" strokeWidth="2.5" strokeLinecap="round" />
                {/* Tassel end */}
                <path d="M46 45 C 46 50, 54 50, 54 45 L 46 45 Z" fill="#fbbf24" />
                <path d="M47 45.5 L47 50 M50 45.5 L50 52 M53 45.5 L53 50" stroke="#f59e0b" strokeWidth="1.5" strokeLinecap="round"/>
            </g>
        </svg>
    </div>
);


const Header: React.FC = () => {
  return (
    <header className="mb-8 text-center pb-4">
      <div className="flex flex-col items-center justify-center">
        <GraduationCapIcon />
        <div className="-mt-4">
          <h1 className="font-exo text-4xl sm:text-5xl font-bold tracking-wider animated-gradient-text">
            SI PINTAR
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