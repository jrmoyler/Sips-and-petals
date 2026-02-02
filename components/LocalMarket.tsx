import React, { useState } from 'react';
import { GoogleGenAI } from "@google/genai";
import { Button, SectionHeader, Badge } from './UI';
import { Place, Pairing, Product } from '../types';
import { Wine, Flower2, MapPin, Star, Search, Loader2, ArrowLeft, RefreshCw } from 'lucide-react';

interface LocalMarketProps {
  onBack: () => void;
  onAddToCart: (pairing: Pairing) => void;
}

export const LocalMarket: React.FC<LocalMarketProps> = ({ onBack, onAddToCart }) => {
  const [activeTab, setActiveTab] = useState<'wine' | 'flower'>('wine');
  const [wineSearch, setWineSearch] = useState('Wineries in Ohio');
  const [flowerSearch, setFlowerSearch] = useState('Flower farms in Ohio');
  
  const [winePlaces, setWinePlaces] = useState<Place[]>([]);
  const [flowerPlaces, setFlowerPlaces] = useState<Place[]>([]);
  
  const [isSearching, setIsSearching] = useState(false);
  
  const [selectedWinery, setSelectedWinery] = useState<Place | null>(null);
  const [selectedFlorist, setSelectedFlorist] = useState<Place | null>(null);

  // Dynamic Image State
  const [generatedWineImage, setGeneratedWineImage] = useState<string | null>(null);
  const [generatedFlowerImage, setGeneratedFlowerImage] = useState<string | null>(null);
  const [isGeneratingWine, setIsGeneratingWine] = useState(false);
  const [isGeneratingFlower, setIsGeneratingFlower] = useState(false);

  // Fallback Placeholders
  const PLACEHOLDER_WINE = 'https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?q=80&w=800&auto=format&fit=crop';
  const PLACEHOLDER_FLOWER = 'https://images.unsplash.com/photo-1466023595606-259837a7836b?q=80&w=800&auto=format&fit=crop';

  const generateLocalImage = async (place: Place, type: 'wine' | 'flower') => {
    // If the place already has a high-quality static image, we can skip generation to keep it instant,
    // or we can proceed to generate a "custom" one. For now, we only generate if no image exists or if forced.
    if (place.image) return;

    const isWine = type === 'wine';
    if (isWine) setIsGeneratingWine(true);
    else setIsGeneratingFlower(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      // Construct a prompt that looks for the specific place's products
      const prompt = isWine
        ? `Professional product photography of a wine bottle from ${place.name} in Ohio. Studio setting.`
        : `Professional product photography of a floral bouquet from ${place.name} in Ohio. Studio setting.`;

      // Use Nano Banana Pro (Gemini 3 Pro Image) to generate professional display
      const response = await ai.models.generateContent({
        model: 'gemini-3-pro-image-preview',
        contents: { parts: [{ text: prompt }] },
        config: {
          imageConfig: {
            aspectRatio: "1:1",
            imageSize: "1K"
          },
          tools: [{ googleSearch: {} }] // Use Search to find what their actual products look like
        }
      });

      let imageUrl = null;
      if (response.candidates?.[0]?.content?.parts) {
        for (const part of response.candidates[0].content.parts) {
           if (part.inlineData) {
             imageUrl = `data:image/png;base64,${part.inlineData.data}`;
             break;
           }
        }
      }

      if (imageUrl) {
        if (isWine) setGeneratedWineImage(imageUrl);
        else setGeneratedFlowerImage(imageUrl);
      }
    } catch (e) {
      console.error("Local image gen failed", e);
    } finally {
      if (isWine) setIsGeneratingWine(false);
      else setIsGeneratingFlower(false);
    }
  };

  const handleSelectPlace = (place: Place) => {
    if (activeTab === 'wine') {
      setSelectedWinery(place);
      // Use the static image immediately if available
      setGeneratedWineImage(place.image || null); 
      if (!place.image) generateLocalImage(place, 'wine'); 
    } else {
      setSelectedFlorist(place);
      setGeneratedFlowerImage(place.image || null);
      if (!place.image) generateLocalImage(place, 'flower');
    }
  };

  const searchPlaces = async (query: string, type: 'wine' | 'flower') => {
    setIsSearching(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      // Using gemini-2.5-flash for tools
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: `Find 8 ${query}. Return them using the googleMaps tool.`,
        config: {
          tools: [{ googleMaps: {} }],
        }
      });

      const chunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
      const places: Place[] = chunks
        .map(chunk => {
           if (chunk.web?.uri && chunk.web?.title) return null;
           const mapData = (chunk as any).maps;
           if (mapData) {
             return {
               name: mapData.title || 'Unknown Place',
               formattedAddress: mapData.placeId || 'Ohio, USA',
               websiteUri: mapData.uri,
               rating: 4.5 + (Math.random() * 0.5),
               // No static image for dynamic results, will need generation
             } as Place;
           }
           return null;
        })
        .filter((p): p is Place => p !== null);

      // FALLBACK FOR DEMO - NOW WITH STATIC "HIGH GEN" IMAGES
      const results = places.length > 0 ? places : [
        { 
          name: type === 'wine' ? 'Valley Vineyards' : 'Ohio Flower Farmers', 
          formattedAddress: 'Morrow, OH', 
          rating: 4.7,
          image: type === 'wine' 
            ? 'https://images.unsplash.com/photo-1560493676-04071c5f467b?q=80&w=800&auto=format&fit=crop' // Vineyard/Wine shot
            : 'https://images.unsplash.com/photo-1466023595606-259837a7836b?q=80&w=800&auto=format&fit=crop' // Flower field
        },
        { 
          name: type === 'wine' ? 'Firelands Winery' : 'Sunny Meadows Flower Farm', 
          formattedAddress: 'Sandusky, OH', 
          rating: 4.6,
          image: type === 'wine'
            ? 'https://images.unsplash.com/photo-1516594915697-87eb3b1c14ea?q=80&w=800&auto=format&fit=crop' // Wine barrels
            : 'https://images.unsplash.com/photo-1527061011665-3652c757a4d4?q=80&w=800&auto=format&fit=crop' // Sunny flowers
        },
        { 
          name: type === 'wine' ? 'Gervasi Vineyard' : 'Fifth Street Flower Farm', 
          formattedAddress: 'Canton, OH', 
          rating: 4.9,
          image: type === 'wine'
            ? 'https://images.unsplash.com/photo-1572569666838-89e47de39739?q=80&w=800&auto=format&fit=crop' // Estate
            : 'https://images.unsplash.com/photo-1558350315-8aa00e8e4590?q=80&w=800&auto=format&fit=crop' // Greenhouse/Flowers
        },
        { 
          name: type === 'wine' ? 'Heineman Winery' : 'Three Buds Flower Market', 
          formattedAddress: 'Put-in-Bay, OH', 
          rating: 4.5,
          image: type === 'wine'
            ? 'https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?q=80&w=800&auto=format&fit=crop' // Wine glass
            : 'https://images.unsplash.com/photo-1595981267035-7b04ca84a82d?q=80&w=800&auto=format&fit=crop' // Market flowers
        },
      ];

      if (type === 'wine') setWinePlaces(results);
      else setFlowerPlaces(results);

    } catch (e) {
      console.error("Map search failed", e);
    } finally {
      setIsSearching(false);
    }
  };

  React.useEffect(() => {
    if (winePlaces.length === 0) searchPlaces(wineSearch, 'wine');
    if (flowerPlaces.length === 0) searchPlaces(flowerSearch, 'flower');
  }, []);

  const handleCreateBundle = () => {
    if (!selectedWinery || !selectedFlorist) return;

    const wine: Product = {
      id: `local-wine-${Date.now()}`,
      name: `Sourced from ${selectedWinery.name}`,
      category: 'wine',
      price: 6000,
      image: generatedWineImage || selectedWinery.image || PLACEHOLDER_WINE,
      attributes: { origin: selectedWinery.formattedAddress },
      description: `A curated selection picked up directly from ${selectedWinery.name}.`
    };

    const flower: Product = {
      id: `local-flower-${Date.now()}`,
      name: `Fresh from ${selectedFlorist.name}`,
      category: 'flower',
      price: 5500,
      image: generatedFlowerImage || selectedFlorist.image || PLACEHOLDER_FLOWER,
      attributes: { origin: selectedFlorist.formattedAddress },
      description: `Seasonal blooms sourced this morning from ${selectedFlorist.name}.`
    };

    const pairing: Pairing = {
      id: `local-bundle-${Date.now()}`,
      name: 'The Ohio Local Bundle',
      wine,
      flower,
      curatorNote: `A hyper-local experience connecting you with ${selectedWinery.name} and ${selectedFlorist.name}.`,
      sentiment: 'Celebration',
      price: 13500,
      image: generatedWineImage || selectedWinery.image || PLACEHOLDER_WINE
    };

    onAddToCart(pairing);
    onBack();
  };

  return (
    <div className="min-h-screen bg-linen animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <button onClick={onBack} className="flex items-center gap-2 text-merlot mb-8 hover:text-eucalyptus">
          <ArrowLeft size={20} /> Back to Shop
        </button>

        <SectionHeader 
          title="Ohio Local Market" 
          subtitle="Support local artisans. Select a winery and a flower farm, and we'll handle the logistics." 
        />

        {/* Bundle Status */}
        <div className="mb-12 bg-white p-6 rounded-sm shadow-sm border border-merlot/10 flex flex-col md:flex-row justify-between items-center gap-6 sticky top-24 z-20">
           <div className="flex gap-8 items-center w-full md:w-auto">
             
             {/* Selected Winery Preview */}
             <div className={`flex items-center gap-4 ${selectedWinery ? 'text-merlot' : 'text-merlot/30'} flex-1`}>
                <div className="w-16 h-16 rounded-sm overflow-hidden bg-merlot/5 border border-merlot/10 flex-shrink-0 relative">
                  {selectedWinery ? (
                     <>
                      <img 
                        src={generatedWineImage || PLACEHOLDER_WINE} 
                        alt="Winery Selection" 
                        className={`w-full h-full object-cover ${isGeneratingWine ? 'opacity-50 blur-sm' : ''}`}
                      />
                      {isGeneratingWine && <div className="absolute inset-0 flex items-center justify-center"><Loader2 className="animate-spin w-4 h-4 text-merlot" /></div>}
                     </>
                  ) : (
                    <div className="w-full h-full flex items-center justify-center"><Wine size={20} /></div>
                  )}
                </div>
                <div>
                  <div className="text-xs uppercase tracking-wider font-bold">Winery</div>
                  <div className="font-serif text-lg leading-tight">{selectedWinery ? selectedWinery.name : 'Select a Winery'}</div>
                </div>
             </div>

             <div className="h-12 w-px bg-merlot/10 hidden md:block"></div>

             {/* Selected Florist Preview */}
             <div className={`flex items-center gap-4 ${selectedFlorist ? 'text-merlot' : 'text-merlot/30'} flex-1`}>
                <div className="w-16 h-16 rounded-sm overflow-hidden bg-merlot/5 border border-merlot/10 flex-shrink-0 relative">
                  {selectedFlorist ? (
                     <>
                      <img 
                        src={generatedFlowerImage || PLACEHOLDER_FLOWER} 
                        alt="Florist Selection" 
                        className={`w-full h-full object-cover ${isGeneratingFlower ? 'opacity-50 blur-sm' : ''}`}
                      />
                      {isGeneratingFlower && <div className="absolute inset-0 flex items-center justify-center"><Loader2 className="animate-spin w-4 h-4 text-merlot" /></div>}
                     </>
                  ) : (
                    <div className="w-full h-full flex items-center justify-center"><Flower2 size={20} /></div>
                  )}
                </div>
                <div>
                  <div className="text-xs uppercase tracking-wider font-bold">Florist</div>
                  <div className="font-serif text-lg leading-tight">{selectedFlorist ? selectedFlorist.name : 'Select a Florist'}</div>
                </div>
             </div>
           </div>
           
           <Button 
             disabled={!selectedWinery || !selectedFlorist || isGeneratingWine || isGeneratingFlower} 
             onClick={handleCreateBundle}
             className="w-full md:w-auto"
           >
             Book Local Courier ($135.00)
           </Button>
        </div>

        {/* Tabs */}
        <div className="flex justify-center mb-8">
          <div className="flex bg-merlot/5 p-1 rounded-sm">
            <button
              onClick={() => setActiveTab('wine')}
              className={`px-8 py-3 rounded-sm transition-all ${activeTab === 'wine' ? 'bg-white shadow-sm text-merlot' : 'text-merlot/50 hover:text-merlot'}`}
            >
              Find Wineries
            </button>
            <button
              onClick={() => setActiveTab('flower')}
              className={`px-8 py-3 rounded-sm transition-all ${activeTab === 'flower' ? 'bg-white shadow-sm text-merlot' : 'text-merlot/50 hover:text-merlot'}`}
            >
              Find Florists
            </button>
          </div>
        </div>

        {/* Search Bar */}
        <div className="max-w-2xl mx-auto flex gap-2 mb-12">
           <input 
             type="text" 
             value={activeTab === 'wine' ? wineSearch : flowerSearch}
             onChange={(e) => activeTab === 'wine' ? setWineSearch(e.target.value) : setFlowerSearch(e.target.value)}
             className="flex-1 border border-merlot/20 rounded-sm px-4 py-3 focus:outline-none focus:border-merlot bg-white"
           />
           <Button onClick={() => searchPlaces(activeTab === 'wine' ? wineSearch : flowerSearch, activeTab)}>
             {isSearching ? <Loader2 className="animate-spin" /> : <Search size={20} />}
           </Button>
        </div>

        {/* Results Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {(activeTab === 'wine' ? winePlaces : flowerPlaces).map((place, idx) => {
             const isSelected = (activeTab === 'wine' && selectedWinery?.name === place.name) || 
                                (activeTab === 'flower' && selectedFlorist?.name === place.name);
             return (
               <div 
                 key={idx} 
                 className={`bg-white border rounded-sm p-6 transition-all hover:shadow-md cursor-pointer
                   ${isSelected ? 'border-merlot ring-1 ring-merlot' : 'border-merlot/10'}
                 `}
                 onClick={() => handleSelectPlace(place)}
               >
                 <div className="relative aspect-[4/3] mb-4 overflow-hidden rounded-sm bg-merlot/5">
                   {place.image ? (
                     <img src={place.image} alt={place.name} className="w-full h-full object-cover" loading="lazy" />
                   ) : (
                     <div className="w-full h-full flex items-center justify-center text-merlot/20">
                       {activeTab === 'wine' ? <Wine size={32} /> : <Flower2 size={32} />}
                     </div>
                   )}
                 </div>

                 <div className="flex justify-between items-start mb-2">
                   <Badge>{activeTab === 'wine' ? 'Vineyard' : 'Grower'}</Badge>
                   {place.rating && (
                     <div className="flex items-center gap-1 text-xs font-bold text-merlot">
                       <Star size={12} fill="currentColor" /> {place.rating.toFixed(1)}
                     </div>
                   )}
                 </div>
                 <h3 className="font-serif text-xl text-merlot mb-2">{place.name}</h3>
                 <div className="flex items-start gap-2 text-merlot/60 text-sm mb-6">
                   <MapPin size={16} className="mt-0.5 flex-shrink-0" />
                   <span>{place.formattedAddress}</span>
                 </div>
                 
                 <button 
                   className={`w-full py-2 border rounded-sm text-sm font-medium transition-colors
                     ${isSelected ? 'bg-merlot text-linen border-merlot' : 'border-merlot text-merlot hover:bg-merlot/5'}
                   `}
                 >
                   {isSelected ? 'Selected' : 'Select Provider'}
                 </button>
               </div>
             );
          })}
        </div>
      </div>
    </div>
  );
};