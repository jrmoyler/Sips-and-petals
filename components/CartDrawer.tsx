import React from 'react';
import { CartItem } from '../types';
import { Button, Price } from './UI';
import { X, Minus, Plus, Trash2 } from 'lucide-react';
import { SmartImage } from './SmartImage';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (id: string, delta: number) => void;
  onRemove: (id: string) => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({ 
  isOpen, 
  onClose, 
  items, 
  onUpdateQuantity,
  onRemove
}) => {
  const total = items.reduce((sum, item) => sum + (item.pairing.price * item.quantity), 0);

  return (
    <>
      {/* Backdrop */}
      <div 
        className={`fixed inset-0 bg-merlot/50 backdrop-blur-sm z-40 transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        onClick={onClose}
      ></div>

      {/* Drawer */}
      <div className={`fixed inset-y-0 right-0 w-full max-w-md bg-linen shadow-2xl z-50 transform transition-transform duration-300 ease-out border-l border-merlot/10 flex flex-col ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        
        {/* Header */}
        <div className="p-6 border-b border-merlot/10 flex justify-between items-center bg-linen">
          <h2 className="font-serif text-2xl text-merlot">Your Selection</h2>
          <button onClick={onClose} className="text-merlot hover:text-eucalyptus transition-colors">
            <X size={24} />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto p-6 space-y-8">
          {items.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-merlot/50 font-serif text-lg">Your cart is empty.</p>
              <button onClick={onClose} className="mt-4 text-eucalyptus hover:underline">Continue Shopping</button>
            </div>
          ) : (
            items.map(item => (
              <div key={item.id} className="flex gap-4">
                <div className="w-20 h-24 flex-shrink-0 bg-white rounded-sm overflow-hidden">
                  <SmartImage
                    query={`Bottle of ${item.pairing.wine.name} paired with ${item.pairing.flower.name}`}
                    fallbackSrc={item.pairing.image}
                    alt={item.pairing.name}
                    className="w-full h-full"
                  />
                </div>
                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-serif text-merlot text-lg">{item.pairing.name}</h3>
                    <p className="text-xs text-eucalyptus">{item.pairing.wine.name} + {item.pairing.flower.name}</p>
                  </div>
                  <div className="flex justify-between items-end">
                    <div className="flex items-center border border-merlot/20 rounded-sm">
                      <button 
                        onClick={() => onUpdateQuantity(item.id, -1)}
                        className="p-1 hover:bg-merlot/5 text-merlot"
                        disabled={item.quantity <= 1}
                      >
                        <Minus size={14} />
                      </button>
                      <span className="px-2 text-sm font-sans text-merlot">{item.quantity}</span>
                      <button 
                        onClick={() => onUpdateQuantity(item.id, 1)}
                        className="p-1 hover:bg-merlot/5 text-merlot"
                      >
                        <Plus size={14} />
                      </button>
                    </div>
                    <div className="flex items-center gap-4">
                       <Price amount={item.pairing.price * item.quantity} />
                       <button onClick={() => onRemove(item.id)} className="text-merlot/40 hover:text-red-800">
                         <Trash2 size={16} />
                       </button>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        <div className="p-6 border-t border-merlot/10 bg-linen">
           <div className="flex justify-between items-center mb-4">
             <span className="font-serif text-lg text-merlot">Subtotal</span>
             <span className="font-serif text-2xl text-merlot font-medium">
               <Price amount={total} />
             </span>
           </div>
           <p className="text-xs text-merlot/60 mb-6 text-center">Shipping and taxes calculated at checkout.</p>
           <Button className="w-full" disabled={items.length === 0}>
             Proceed to Checkout
           </Button>
        </div>

      </div>
    </>
  );
};