import React from 'react';

export const Button = ({ 
  children, 
  variant = 'primary', 
  className = '', 
  onClick,
  disabled = false
}: { 
  children?: React.ReactNode; 
  variant?: 'primary' | 'outline' | 'ghost'; 
  className?: string; 
  onClick?: () => void;
  disabled?: boolean;
}) => {
  const baseStyle = "px-6 py-3 font-medium transition-all duration-200 rounded-sm font-serif tracking-wide disabled:opacity-50 disabled:cursor-not-allowed";
  const variants = {
    primary: "bg-merlot text-linen hover:bg-merlot-dark hover:shadow-lg",
    outline: "border border-merlot text-merlot hover:bg-merlot hover:text-linen",
    ghost: "text-merlot hover:text-eucalyptus"
  };

  return (
    <button 
      onClick={onClick} 
      className={`${baseStyle} ${variants[variant]} ${className}`}
      disabled={disabled}
    >
      {children}
    </button>
  );
};

export const SectionHeader = ({ title, subtitle }: { title: string; subtitle?: string }) => (
  <div className="mb-12 text-center">
    <h2 className="text-4xl md:text-5xl font-serif text-merlot mb-4">{title}</h2>
    {subtitle && (
      <p className="text-eucalyptus font-sans text-lg max-w-2xl mx-auto">{subtitle}</p>
    )}
    <div className="w-16 h-0.5 bg-merlot mx-auto mt-6"></div>
  </div>
);

export const Price = ({ amount }: { amount: number }) => {
  return (
    <span className="font-serif text-lg text-merlot">
      ${(amount / 100).toFixed(2)}
    </span>
  );
};

export const Badge = ({ children }: { children?: React.ReactNode }) => (
  <span className="inline-block px-2 py-1 text-xs uppercase tracking-wider border border-eucalyptus text-eucalyptus rounded-sm bg-linen/50">
    {children}
  </span>
);