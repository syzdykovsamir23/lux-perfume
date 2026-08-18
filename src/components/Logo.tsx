import React from 'react';

interface LogoProps {
  variant?: 'light' | 'dark';
  size?: 'sm' | 'md' | 'lg';
  src?: string;
}

const sizeMap = {
  sm: { height: 'h-10 md:h-12', width: 'w-auto' },
  md: { height: 'h-12 md:h-16', width: 'w-auto' },
  lg: { height: 'h-16 md:h-24', width: 'w-auto' },
};

const Logo: React.FC<LogoProps> = ({ variant = 'dark', size = 'md', src }) => {
  const s = sizeMap[size];
  const borderColor = variant === 'light' ? 'border-white/20' : 'border-line';

  return (
    <div className={`${s.height} ${s.width} flex items-center justify-center`}>
      {src ? (
        <img
          src={src}
          alt="7212 LUX PARFUME"
          className={`${s.height} ${s.width} object-contain`}
        />
      ) : (
        <div
          className={`${s.height} aspect-[2/1] border-2 ${borderColor} rounded flex items-center justify-center`}
        >
          <svg
            className="w-6 h-6 opacity-20"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
            />
          </svg>
        </div>
      )}
    </div>
  );
};

export default Logo;
