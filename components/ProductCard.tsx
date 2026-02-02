import React from 'react';
import { Pairing } from '../types';
import { Price, Badge } from './UI';
import { ShoppingBag, Flower2, Wine } from 'lucide-react';
import { SmartImage } from './SmartImage';

interface ProductCardProps {
  pairing: Pairing;
  onAdd: (pairing: Pairing) => void;
  onView: (pairing: Pairing) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ pairing, onAdd, onView }) => {
  return (
    <div className="group relative bg-linen border border-transparent hover:border-eucalyptus/30 transition-all duration-300">
      {/* Image Container - Aspect 3:4 */}
      <div className="relative aspect-[3/4] overflow-hidden rounded-sm cursor-pointer" onClick={() => onView(pairing)}>
        <SmartImage
          query={`Bottle of ${pairing.wine.name} paired with ${pairing.flower.name}`}
          fallbackSrc={pairing.image}
          alt={pairing.name}
          className="w-full h-full transition-transform duration-700 group-hover:scale-105"
        />
        
        {/* Overlay on hover */}
        <div className="absolute inset-0 bg-merlot/0 group-hover:bg-merlot/10 transition-colors duration-300"></div>
        
        {/* Quick Add Button - Appears on Hover */}
        <button 
          onClick={(e) => { e.stopPropagation(); onAdd(pairing); }}
          className="absolute bottom-4 right-4 bg-merlot text-linen p-3 rounded-full opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 shadow-lg hover:bg-merlot-dark z-10"
        >
          <ShoppingBag size={18} />
        </button>

        <div className="absolute top-4 left-4 z-10">
          <Badge>{pairing.sentiment}</Badge>
        </div>
      </div>

      {/* Content */}
      <div className="pt-4 pb-2">
        <div className="flex justify-between items-start mb-2">
          <h3 
            className="font-serif text-xl text-merlot cursor-pointer hover:text-eucalyptus transition-colors"
            onClick={() => onView(pairing)}
          >
            {pairing.name}
          </h3>
          <Price amount={pairing.price} />
        </div>
        
        {/* Tiny details */}
        <div className="flex items-center gap-4 text-xs text-eucalyptus mb-3 font-sans">
          <div className="flex items-center gap-1">
            <Wine size={12} />
            <span>{pairing.wine.name}</span>
          </div>
          <div className="w-1 h-1 bg-eucalyptus rounded-full"></div>
          <div className="flex items-center gap-1">
            <Flower2 size={12} />
            <span>{pairing.flower.name}</span>
          </div>
        </div>

        <p className="text-sm text-merlot/70 line-clamp-2 font-sans leading-relaxed">
          {pairing.curatorNote}
        </p>
      </div>
    </div>
  );
};