import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Pairing } from '../types';
import { ProductCard } from './ProductCard';

interface CarouselProps {
  items: Pairing[];
  onAdd: (pairing: Pairing) => void;
  onView: (pairing: Pairing) => void;
}

export const Carousel: React.FC<CarouselProps> = ({ items, onAdd, onView }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [itemsPerPage, setItemsPerPage] = useState(1);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) setItemsPerPage(3);
      else if (window.innerWidth >= 640) setItemsPerPage(2);
      else setItemsPerPage(1);
    };
    
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Calculate total distinct pages we can slide to
  const totalPositions = Math.max(1, items.length - itemsPerPage + 1);

  const next = () => {
    setCurrentIndex((prev) => (prev + 1) % totalPositions);
  };

  const prev = () => {
    setCurrentIndex((prev) => (prev - 1 + totalPositions) % totalPositions);
  };

  // Prevent index out of bounds on resize
  useEffect(() => {
     if (currentIndex >= totalPositions) {
         setCurrentIndex(Math.max(0, totalPositions - 1));
     }
  }, [itemsPerPage, totalPositions, currentIndex]);

  return (
    <div className="relative group px-0 md:px-4">
      <div className="overflow-hidden -mx-3 p-3">
        <div 
          className="flex transition-transform duration-500 ease-out"
          style={{ transform: `translateX(-${currentIndex * (100 / itemsPerPage)}%)` }}
        >
          {items.map((item, index) => (
            <div 
              key={`${item.id}-${index}`} 
              className="flex-shrink-0 px-3 transition-all duration-300"
              style={{ width: `${100 / itemsPerPage}%` }}
            >
              <ProductCard pairing={item} onAdd={onAdd} onView={onView} />
            </div>
          ))}
        </div>
      </div>

      <button 
        onClick={prev}
        className="absolute left-0 top-1/2 -translate-y-1/2 -ml-2 md:-ml-6 bg-linen/90 backdrop-blur-md border border-merlot/10 p-3 rounded-full text-merlot shadow-lg opacity-0 group-hover:opacity-100 transition-all hover:bg-merlot hover:text-linen z-10 disabled:opacity-0"
        aria-label="Previous slide"
        disabled={totalPositions <= 1}
      >
        <ChevronLeft size={24} />
      </button>

      <button 
        onClick={next}
        className="absolute right-0 top-1/2 -translate-y-1/2 -mr-2 md:-mr-6 bg-linen/90 backdrop-blur-md border border-merlot/10 p-3 rounded-full text-merlot shadow-lg opacity-0 group-hover:opacity-100 transition-all hover:bg-merlot hover:text-linen z-10 disabled:opacity-0"
        aria-label="Next slide"
        disabled={totalPositions <= 1}
      >
        <ChevronRight size={24} />
      </button>
      
      {/* Indicators */}
      {totalPositions > 1 && (
        <div className="flex justify-center mt-8 gap-2">
          {Array.from({ length: totalPositions }).map((_, idx) => (
             <button
               key={idx}
               onClick={() => setCurrentIndex(idx)}
               className={`h-1.5 rounded-full transition-all duration-300 ${idx === currentIndex ? 'w-8 bg-merlot' : 'w-2 bg-merlot/20'}`}
               aria-label={`Go to slide ${idx + 1}`}
             />
          ))}
        </div>
      )}
    </div>
  );
};