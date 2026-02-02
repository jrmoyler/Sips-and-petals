import React, { useState, useEffect } from 'react';
import { Layout } from './components/Layout';
import { AgeGate } from './components/AgeGate';
import { ProductCard } from './components/ProductCard';
import { CartDrawer } from './components/CartDrawer';
import { CreatorStudio } from './components/CreatorStudio';
import { LocalMarket } from './components/LocalMarket';
import { Button, SectionHeader } from './components/UI';
import { Carousel } from './components/Carousel';
import { PAIRINGS, SENTIMENTS } from './constants';
import { Pairing, CartItem, ViewState } from './types';
import { ArrowRight, Star, Truck, Calendar } from 'lucide-react';

const App = () => {
  const [isAgeVerified, setIsAgeVerified] = useState<boolean>(false);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCreatorOpen, setIsCreatorOpen] = useState(false);
  const [viewState, setViewState] = useState<ViewState>('home');
  const [activeSentiment, setActiveSentiment] = useState<string>('All');

  // Load cart from local storage on mount
  useEffect(() => {
    const savedCart = localStorage.getItem('sipspetals_cart');
    if (savedCart) {
      setCart(JSON.parse(savedCart));
    }
    
    const verified = localStorage.getItem('sipspetals_age_verified');
    if (verified === 'true') {
      setIsAgeVerified(true);
    }
  }, []);

  // Save cart to local storage
  useEffect(() => {
    localStorage.setItem('sipspetals_cart', JSON.stringify(cart));
  }, [cart]);

  const handleAgeVerify = () => {
    setIsAgeVerified(true);
    localStorage.setItem('sipspetals_age_verified', 'true');
  };

  const addToCart = (pairing: Pairing) => {
    setCart(prev => {
      const existing = prev.find(item => item.pairing.id === pairing.id);
      if (existing) {
        return prev.map(item => 
          item.pairing.id === pairing.id 
            ? { ...item, quantity: item.quantity + 1 } 
            : item
        );
      }
      return [...prev, { id: Math.random().toString(36).substr(2, 9), pairing, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const updateQuantity = (id: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.id === id) {
        return { ...item, quantity: Math.max(1, item.quantity + delta) };
      }
      return item;
    }));
  };

  const removeFromCart = (id: string) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const filteredPairings = activeSentiment === 'All' 
    ? PAIRINGS 
    : PAIRINGS.filter(p => p.sentiment === activeSentiment);

  // Duplicate pairings for carousel demo to have enough items to scroll
  const featuredPairings = [...PAIRINGS, ...PAIRINGS].map((p, i) => ({ ...p, id: `${p.id}-featured-${i}` }));

  return (
    <>
      <AgeGate onVerify={handleAgeVerify} />
      
      <Layout 
        onOpenCart={() => setIsCartOpen(true)} 
        onOpenCreator={() => setIsCreatorOpen(true)}
        onOpenLocal={() => setViewState('local-market')}
        cartCount={cart.reduce((a, b) => a + b.quantity, 0)}
      >
        
        {viewState === 'local-market' ? (
          <LocalMarket 
            onBack={() => setViewState('home')} 
            onAddToCart={addToCart} 
          />
        ) : (
          <>
            {/* HERO SECTION */}
            <section className="relative h-[85vh] flex items-center overflow-hidden bg-merlot">
               <div className="absolute inset-0 grid grid-cols-2">
                  <div className="hidden md:block bg-[url('https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center opacity-60 mix-blend-overlay"></div>
                  <div className="col-span-2 md:col-span-1 bg-[url('https://images.unsplash.com/photo-1508610018973-232a3bc4d83c?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center opacity-80 mix-blend-overlay"></div>
               </div>
               
               <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
                 <div className="bg-linen/90 backdrop-blur-sm p-8 md:p-16 max-w-2xl rounded-sm border border-merlot/10 shadow-2xl">
                   <span className="block text-eucalyptus uppercase tracking-widest text-sm mb-4 font-semibold">Seasonal Collection</span>
                   <h1 className="text-5xl md:text-7xl font-serif text-merlot mb-6 leading-tight">
                     Pour the Wine.<br/>Smell the Roses.
                   </h1>
                   <p className="text-merlot/80 text-lg md:text-xl mb-8 font-sans leading-relaxed max-w-lg">
                     Experience the art of the perfect pairing. Boutique vintages matched with hand-selected seasonal botanicals.
                   </p>
                   <div className="flex flex-col sm:flex-row gap-4">
                     <Button onClick={() => document.getElementById('shop')?.scrollIntoView({ behavior: 'smooth'})}>
                       Shop the Collection
                     </Button>
                     <Button variant="outline" onClick={() => setIsCreatorOpen(true)}>
                       Design Your Own
                     </Button>
                   </div>
                 </div>
               </div>
            </section>

            {/* VALUE PROPS */}
            <section className="py-20 bg-linen border-b border-merlot/5">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                 <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
                   <div className="flex flex-col items-center">
                     <div className="w-16 h-16 bg-merlot/5 rounded-full flex items-center justify-center mb-6 text-merlot">
                        <Star size={32} strokeWidth={1} />
                     </div>
                     <h3 className="text-xl font-serif text-merlot mb-2">Curated Perfection</h3>
                     <p className="text-merlot/60 font-sans">Every bottle is tasted and every bouquet designed to create a harmonious sensory profile.</p>
                   </div>
                   <div className="flex flex-col items-center">
                     <div className="w-16 h-16 bg-merlot/5 rounded-full flex items-center justify-center mb-6 text-merlot">
                        <Truck size={32} strokeWidth={1} />
                     </div>
                     <h3 className="text-xl font-serif text-merlot mb-2">Direct to Door</h3>
                     <p className="text-merlot/60 font-sans">We route orders to the nearest artisan florist and distributor for maximum freshness.</p>
                   </div>
                   <div className="flex flex-col items-center">
                     <div className="w-16 h-16 bg-merlot/5 rounded-full flex items-center justify-center mb-6 text-merlot">
                        <Calendar size={32} strokeWidth={1} />
                     </div>
                     <h3 className="text-xl font-serif text-merlot mb-2">Monthly Magic</h3>
                     <p className="text-merlot/60 font-sans">Join our subscription club for a monthly surprise of seasonal joy.</p>
                   </div>
                 </div>
              </div>
            </section>

            {/* FEATURED CAROUSEL */}
            <section className="py-24 bg-merlot/5">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <SectionHeader 
                  title="Featured Collections" 
                  subtitle="Our sommelier's top picks for this season. Limited availability."
                />
                <Carousel 
                  items={featuredPairings}
                  onAdd={addToCart}
                  onView={() => {}} 
                />
              </div>
            </section>

            {/* SHOP SECTION */}
            <section id="shop" className="py-24 bg-linen">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <SectionHeader 
                  title="Shop by Sentiment" 
                  subtitle="We've done the hard work of pairing. You simply choose the feeling you want to gift."
                />

                {/* Filter Tabs */}
                <div className="flex flex-wrap justify-center gap-4 mb-16">
                  <button 
                    onClick={() => setActiveSentiment('All')}
                    className={`px-6 py-2 rounded-full border transition-all duration-300 font-sans text-sm tracking-wide
                      ${activeSentiment === 'All' 
                        ? 'bg-merlot text-linen border-merlot' 
                        : 'bg-transparent text-merlot border-merlot/30 hover:border-merlot'}`}
                  >
                    All Pairings
                  </button>
                  {SENTIMENTS.map(sentiment => (
                    <button 
                      key={sentiment}
                      onClick={() => setActiveSentiment(sentiment)}
                      className={`px-6 py-2 rounded-full border transition-all duration-300 font-sans text-sm tracking-wide
                        ${activeSentiment === sentiment 
                          ? 'bg-merlot text-linen border-merlot' 
                          : 'bg-transparent text-merlot border-merlot/30 hover:border-merlot'}`}
                    >
                      {sentiment}
                    </button>
                  ))}
                </div>

                {/* Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                  {filteredPairings.map(pairing => (
                    <ProductCard 
                      key={pairing.id} 
                      pairing={pairing} 
                      onAdd={addToCart}
                      onView={() => {}} 
                    />
                  ))}
                </div>
              </div>
            </section>

            {/* SUBSCRIPTION BANNER */}
            <section className="py-24 bg-merlot text-linen relative overflow-hidden">
              <div className="absolute top-0 right-0 w-1/2 h-full opacity-10 pointer-events-none">
                 {/* Decorative abstract shape or pattern could go here */}
                 <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" className="w-full h-full fill-current">
                    <path d="M44.7,-76.4C58.9,-69.2,71.8,-59.1,81.6,-46.6C91.4,-34.1,98.1,-19.2,95.8,-5.2C93.5,8.8,82.2,21.9,71.6,33.3C61,44.7,51.1,54.4,39.9,62.1C28.7,69.8,16.2,75.5,2.6,71.1C-11,66.6,-25.8,51.9,-38.7,40.1C-51.6,28.3,-62.6,19.4,-67.6,7.8C-72.6,-3.8,-71.6,-18.1,-63.4,-29.2C-55.2,-40.3,-39.8,-48.2,-25.9,-55.5C-12,-62.8,0.4,-69.5,13.8,-71.3C27.2,-73.1,41.6,-70,44.7,-76.4Z" transform="translate(100 100)" />
                 </svg>
              </div>
              
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="flex flex-col md:flex-row items-center justify-between gap-12">
                  <div className="max-w-2xl">
                    <h2 className="text-4xl md:text-5xl font-serif mb-6">The Monthly Pairing Club</h2>
                    <p className="text-linen/80 text-lg mb-8 font-sans leading-relaxed">
                      Join our exclusive community of sensory connoisseurs. Receive a seasonal bouquet and a sommelier-selected bottle on the 1st of every month.
                    </p>
                    <ul className="space-y-4 mb-8 text-linen/70 font-sans">
                      <li className="flex items-center gap-3">
                        <div className="w-1.5 h-1.5 rounded-full bg-eucalyptus"></div>
                        First access to limited edition vintages
                      </li>
                      <li className="flex items-center gap-3">
                        <div className="w-1.5 h-1.5 rounded-full bg-eucalyptus"></div>
                        Curator notes and pairing guides included
                      </li>
                      <li className="flex items-center gap-3">
                        <div className="w-1.5 h-1.5 rounded-full bg-eucalyptus"></div>
                        Free shipping on all club orders
                      </li>
                    </ul>
                    <Button className="bg-linen text-merlot hover:bg-eucalyptus hover:text-white border-none">
                      Subscribe for $85/mo
                    </Button>
                  </div>
                  <div className="hidden md:block w-full max-w-sm">
                    <div className="aspect-[3/4] bg-linen/10 rounded-sm border border-linen/20 p-2 rotate-3">
                       <img src="https://images.unsplash.com/photo-1595981267035-7b04ca84a82d?q=80&w=1000&auto=format&fit=crop" alt="Subscription Box" className="w-full h-full object-cover rounded-sm" />
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </>
        )}

      </Layout>

      {isCreatorOpen && (
        <CreatorStudio 
          onClose={() => setIsCreatorOpen(false)} 
          onAddToCart={addToCart} 
        />
      )}

      <CartDrawer 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)} 
        items={cart} 
        onUpdateQuantity={updateQuantity}
        onRemove={removeFromCart}
      />
    </>
  );
};

export default App;