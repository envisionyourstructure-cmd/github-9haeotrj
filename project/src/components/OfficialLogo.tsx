import React from 'react';

interface OfficialLogoProps {
  size?: 'small' | 'medium' | 'large';
  color?: string;
}

export const OfficialLogo: React.FC<OfficialLogoProps> = ({ 
  size = 'medium', 
  color = 'white' 
}) => {
  const dimensions = {
    small: { width: 40, height: 24 },
    medium: { width: 50, height: 30 },
    large: { width: 70, height: 42 }
  };

  const { width, height } = dimensions[size];

  return (
    <svg 
      width={width} 
      height={height} 
      viewBox="0 0 50 30" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
      aria-label="On Notice Logo - Abstract Eye"
    >
      {/* Outer eye shape - almond */}
      <ellipse 
        cx="25" 
        cy="15" 
        rx="20" 
        ry="8" 
        stroke={color} 
        strokeWidth="2" 
        fill="none"
      />
      
      {/* Inner iris */}
      <ellipse 
        cx="25" 
        cy="15" 
        rx="8" 
        ry="6" 
        stroke={color} 
        strokeWidth="1.5" 
        fill="none"
      />
      
      {/* Pupil */}
      <ellipse 
        cx="25" 
        cy="15" 
        rx="3" 
        ry="4" 
        fill={color}
      />
      
      {/* Eye corner accents */}
      <path 
        d="M5 15 L10 13 L10 17 Z" 
        stroke={color} 
        strokeWidth="1.5" 
        fill="none"
      />
      <path 
        d="M45 15 L40 13 L40 17 Z" 
        stroke={color} 
        strokeWidth="1.5" 
        fill="none"
      />
    </svg>
  );
};