import React from 'react';

export const Logo = ({ className = "h-12 w-auto", color = "currentColor" }: { className?: string; color?: string }) => (
  <svg
    viewBox="0 0 200 200"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    fill="none"
  >
    {/* Bottle Silhouette */}
    <path 
      d="M92 45V65C92 67 88 70 88 80V160H112V80C112 70 108 67 108 65V45H92Z" 
      fill={color} 
    />
    <path 
      d="M97 45V35H103V45H97Z" 
      fill={color} 
    />

    {/* Wine Glass */}
    <path 
      d="M125 100V115C125 125 132 132 142 132C152 132 159 125 159 115V100H125ZM140 132V155H132V160H152V155H144V132H140Z" 
      fill={color} 
    />

    {/* Floral - Left Tulip */}
    <path 
      d="M60 90C50 80 40 90 40 100C40 115 55 120 70 110" 
      stroke={color} 
      strokeWidth="6" 
      strokeLinecap="round"
    />
    <path 
      d="M65 110Q60 130 50 140" 
      stroke={color} 
      strokeWidth="4" 
      strokeLinecap="round"
    />

    {/* Floral - Right Leaf/Flower */}
    <path 
      d="M160 80C170 70 180 80 180 90C180 105 165 110 150 100" 
      stroke={color} 
      strokeWidth="6" 
      strokeLinecap="round"
    />
    <path 
      d="M155 100Q160 120 170 130" 
      stroke={color} 
      strokeWidth="4" 
      strokeLinecap="round"
    />

    {/* Bottom Foliage */}
    <path 
      d="M88 140C70 135 60 125 50 150" 
      stroke={color} 
      strokeWidth="5" 
      strokeLinecap="round"
    />
    <path 
      d="M112 140C130 135 140 125 150 150" 
      stroke={color} 
      strokeWidth="5" 
      strokeLinecap="round"
    />

    {/* Decorative Circle/Flower Center */}
    <circle cx="50" cy="70" r="8" fill={color} />
    <circle cx="170" cy="60" r="6" fill={color} />
  </svg>
);