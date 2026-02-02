import React from 'react';
import { ShoppingBag, Search, Menu, Wand2, Map } from 'lucide-react';
import { Logo } from './Logo';

interface LayoutProps {
  children: React.ReactNode;
  onOpenCart: () => void;
  onOpenCreator: () => void;
  onOpenLocal: () => void;
  cartCount: number;
}

export const Layout: React.FC<LayoutProps> = ({ children, onOpenCart, onOpenCreator, onOpenLocal, cartCount }) => {
  return (
    <div className="min-h-screen flex flex-col bg-linen">
      {/* Sticky Header */}
      <header className="sticky top-0 z-30 bg-linen/90 backdrop-blur-md border-b border-merlot/5 transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Left Nav (Desktop) */}
            <div className="hidden md:flex gap-6 items-center">
              <a href="#" className="text-merlot hover:text-eucalyptus font-serif italic">Shop Wines</a>
              <a href="#" className="text-merlot hover:text-eucalyptus font-serif italic">Shop Florals</a>
              
              <div className="h-4 w-px bg-merlot/20 mx-2"></div>
              
              <button 
                onClick={onOpenCreator}
                className="flex items-center gap-2 text-merlot hover:text-eucalyptus font-serif italic text-sm"
              >
                <Wand2 size={14} />
                <span>Custom Studio</span>
              </button>
              
              <button 
                onClick={onOpenLocal}
                className="flex items-center gap-2 text-merlot hover:text-eucalyptus font-serif italic text-sm"
              >
                <Map size={14} />
                <span>Ohio Local</span>
              </button>
            </div>

            {/* Mobile Menu */}
            <div className="md:hidden">
              <button className="text-merlot p-2">
                <Menu />
              </button>
            </div>

            {/* Logo */}
            <div className="flex-shrink-0 flex items-center justify-center gap-3 cursor-pointer" onClick={() => window.location.reload()}>
              <Logo className="h-12 w-auto text-merlot" />
              <h1 className="text-2xl md:text-3xl font-serif text-merlot tracking-tight">Sips & Petals</h1>
            </div>

            {/* Right Actions */}
            <div className="flex items-center gap-4 md:gap-6">
              <button className="text-merlot hover:text-eucalyptus transition-colors">
                <Search size={20} />
              </button>
              <button 
                onClick={onOpenCart}
                className="relative text-merlot hover:text-eucalyptus transition-colors p-2"
              >
                <ShoppingBag size={20} />
                {cartCount > 0 && (
                  <span className="absolute top-0 right-0 inline-flex items-center justify-center px-1.5 py-0.5 text-xs font-bold leading-none text-linen bg-merlot rounded-full">
                    {cartCount}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow">
        {children}
      </main>

      {/* Mega Footer */}
      <footer className="bg-merlot text-linen pt-20 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
            
            {/* Brand Column */}
            <div className="col-span-1 md:col-span-1">
              <h2 className="text-2xl font-serif mb-6 flex items-center gap-2">
                <Logo className="h-8 w-auto text-linen" color="currentColor" />
                <span>Sips & Petals</span>
              </h2>
              <p className="text-linen/70 text-sm leading-relaxed mb-6 font-sans">
                Curating the ultimate sensory experience by pairing boutique wines with seasonal florals. Delivered to your door with care.
              </p>
              <div className="flex gap-4">
                 {/* Social placeholders */}
                 <div className="w-8 h-8 rounded-full border border-linen/30 flex items-center justify-center hover:bg-linen hover:text-merlot transition-colors cursor-pointer">IG</div>
                 <div className="w-8 h-8 rounded-full border border-linen/30 flex items-center justify-center hover:bg-linen hover:text-merlot transition-colors cursor-pointer">FB</div>
                 <div className="w-8 h-8 rounded-full border border-linen/30 flex items-center justify-center hover:bg-linen hover:text-merlot transition-colors cursor-pointer">PT</div>
              </div>
            </div>

            {/* Links Column 1 */}
            <div>
              <h3 className="font-serif text-lg mb-6">Shop</h3>
              <ul className="space-y-4 text-linen/70 text-sm font-sans">
                <li><a href="#" className="hover:text-white transition-colors">All Pairings</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Subscriptions</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Corporate Gifting</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Gift Cards</a></li>
              </ul>
            </div>

            {/* Links Column 2 */}
            <div>
              <h3 className="font-serif text-lg mb-6">Company</h3>
              <ul className="space-y-4 text-linen/70 text-sm font-sans">
                <li><a href="#" className="hover:text-white transition-colors">Our Story</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Sustainability</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Partners</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
              </ul>
            </div>

            {/* Newsletter */}
            <div>
              <h3 className="font-serif text-lg mb-6">Stay Connected</h3>
              <p className="text-linen/70 text-sm mb-4 font-sans">Receive seasonal pairing tips and exclusive offers.</p>
              <div className="flex gap-2">
                <input 
                  type="email" 
                  placeholder="Email Address" 
                  className="bg-merlot-dark border border-linen/20 px-4 py-2 text-sm text-linen placeholder:text-linen/30 w-full focus:outline-none focus:border-eucalyptus"
                />
                <button className="bg-linen text-merlot px-4 py-2 text-sm font-medium hover:bg-eucalyptus hover:text-white transition-colors">
                  Join
                </button>
              </div>
            </div>
          </div>

          <div className="border-t border-linen/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-linen/40 font-sans">
            <p>&copy; 2024 Sips and Petals. All rights reserved.</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-linen">Privacy Policy</a>
              <a href="#" className="hover:text-linen">Terms of Service</a>
              <a href="#" className="hover:text-linen">Shipping & Returns</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};