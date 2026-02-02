import React, { useState, useEffect, useRef } from 'react';

interface SmartImageProps {
  // Query is preserved for interface compatibility but not used for generation
  query?: string;
  fallbackSrc: string;
  alt: string;
  className?: string;
}

export const SmartImage: React.FC<SmartImageProps> = ({ fallbackSrc, alt, className = '' }) => {
  const [isVisible, setIsVisible] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: '200px' } // Load well before it enters viewport
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <div ref={containerRef} className={`relative overflow-hidden bg-linen/20 ${className}`}>
      {isVisible && (
        <img 
          src={fallbackSrc} 
          alt={alt} 
          loading="lazy"
          onLoad={() => setIsLoaded(true)}
          className={`w-full h-full object-cover transition-all duration-700 ${isLoaded ? 'opacity-100 blur-0' : 'opacity-0 blur-sm'}`} 
        />
      )}
      {!isLoaded && (
        <div className="absolute inset-0 bg-merlot/5 animate-pulse" />
      )}
    </div>
  );
};