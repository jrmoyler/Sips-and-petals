import React, { useState } from 'react';
import { GoogleGenAI } from "@google/genai";
import { Button } from './UI';
import { Pairing, Product } from '../types';
import { Wine, Flower2, Wand2, Loader2, X, Sparkles } from 'lucide-react';

interface CreatorStudioProps {
  onClose: () => void;
  onAddToCart: (pairing: Pairing) => void;
}

export const CreatorStudio: React.FC<CreatorStudioProps> = ({ onClose, onAddToCart }) => {
  const [wineDesc, setWineDesc] = useState('');
  const [wineImage, setWineImage] = useState<string | null>(null);
  const [isWineLoading, setIsWineLoading] = useState(false);

  const [flowerDesc, setFlowerDesc] = useState('');
  const [flowerImage, setFlowerImage] = useState<string | null>(null);
  const [isFlowerLoading, setIsFlowerLoading] = useState(false);

  // Concierge State
  const [moodInput, setMoodInput] = useState('');
  const [isConciergeLoading, setIsConciergeLoading] = useState(false);
  const [showConcierge, setShowConcierge] = useState(true);

  // Placeholders
  const WINE_PLACEHOLDER = "https://images.unsplash.com/photo-1559563362-c667ba5f5480?q=80&w=800&auto=format&fit=crop";
  const FLOWER_PLACEHOLDER = "https://images.unsplash.com/photo-1596627689972-c2cb1a8b693e?q=80&w=800&auto=format&fit=crop";

  const generateImage = async (type: 'wine' | 'flower', prompt: string) => {
    if (!prompt) return;
    
    const isWine = type === 'wine';
    if (isWine) setIsWineLoading(true);
    else setIsFlowerLoading(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const subject = isWine ? 'a premium wine bottle' : 'a sophisticated floral arrangement';
      
      // We use Gemini 3 Pro Image (Nano Banana Pro) with Google Search grounding
      // to ensure the visual representation matches the real-world product description.
      const fullPrompt = `
        Create a high-end commercial product photograph of: ${prompt}.
        Context: ${subject}.
        Style: Ultra-luxury studio photography, 8k resolution, cinematic lighting, beige linen background.
        Visual Accuracy: Use Google Search to ensure the bottle shape/label style or flower variety is accurate to the description.
      `.trim();

      const response = await ai.models.generateContent({
        model: 'gemini-3-pro-image-preview',
        contents: { parts: [{ text: fullPrompt }] },
        config: {
          imageConfig: {
            aspectRatio: "3:4",
            imageSize: "1K" // High quality for professional display
          },
          tools: [{ googleSearch: {} }] // Grounding for visual accuracy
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
        if (isWine) setWineImage(imageUrl);
        else setFlowerImage(imageUrl);
      }
    } catch (e) {
      console.error("Generation failed", e);
      // We keep the placeholder or previous image on failure
    } finally {
      if (isWine) setIsWineLoading(false);
      else setIsFlowerLoading(false);
    }
  };

  const handleConciergeSuggest = async () => {
    if (!moodInput) return;
    setIsConciergeLoading(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const prompt = `
        Act as an expert sommelier and master florist. 
        I am a user looking for a luxury wine and flower pairing for the following occasion/mood: "${moodInput}".
        
        Using Google Search, find EXACT, REAL-WORLD products that are currently available.
        
        Requirements:
        1. **Seasonality**: Suggest flowers and wines that match the current season (infer from mood if needed).
        2. **Real Products**: Do not make up names. Find a specific vintage wine (e.g., "Caymus 2020 Cabernet") and a specific flower variety.
        3. **Visual Cohesion**: Ensure the colors complement each other.
        
        Return the response in strictly valid JSON format with keys "wineSuggestion" and "flowerSuggestion".
        Example JSON:
        {
          "wineSuggestion": "2019 Silver Oak Napa Valley Cabernet Sauvignon",
          "flowerSuggestion": "Burgundy Black Baccara Roses with Eucalyptus"
        }
      `;

      // Use Gemini 3 Pro for complex reasoning and search
      const response = await ai.models.generateContent({
        model: 'gemini-3-pro-preview',
        contents: prompt,
        config: {
          responseMimeType: 'application/json',
          tools: [{ googleSearch: {} }]
        }
      });

      const text = response.text;
      if (text) {
        const json = JSON.parse(text);
        setWineDesc(json.wineSuggestion);
        setFlowerDesc(json.flowerSuggestion);
        setShowConcierge(false);

        // Trigger the image generation for these exact products
        await Promise.all([
          generateImage('wine', json.wineSuggestion),
          generateImage('flower', json.flowerSuggestion)
        ]);
      }
    } catch (e) {
      console.error("Concierge failed", e);
      alert("Our sommelier is busy. Please try again.");
    } finally {
      setIsConciergeLoading(false);
    }
  };

  const handleCreatePairing = () => {
    // Allow creation even if using placeholders (if generation failed or user skipped)
    const finalWineImage = wineImage || WINE_PLACEHOLDER;
    const finalFlowerImage = flowerImage || FLOWER_PLACEHOLDER;

    const wine: Product = {
      id: `custom-wine-${Date.now()}`,
      name: 'Bespoke Vintage',
      category: 'wine',
      price: 5500,
      image: finalWineImage,
      attributes: { type: 'Custom' },
      description: wineDesc
    };

    const flower: Product = {
      id: `custom-flower-${Date.now()}`,
      name: 'Bespoke Florals',
      category: 'flower',
      price: 5000,
      image: finalFlowerImage,
      attributes: { type: 'Custom' },
      description: flowerDesc
    };

    const pairing: Pairing = {
      id: `custom-pairing-${Date.now()}`,
      name: 'Your Custom Collection',
      wine,
      flower,
      curatorNote: `A custom curation: "${wineDesc}" paired with "${flowerDesc}".`,
      sentiment: 'Self-Care',
      price: 10500,
      image: finalWineImage 
    };

    onAddToCart(pairing);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-linen flex flex-col animate-in fade-in duration-300">
      <div className="flex justify-between items-center p-6 border-b border-merlot/10 bg-linen">
        <h2 className="text-2xl font-serif text-merlot">Bespoke Pairing Studio</h2>
        <button onClick={onClose} className="p-2 hover:bg-merlot/5 rounded-full text-merlot">
          <X size={24} />
        </button>
      </div>
      
      <div className="flex-1 overflow-y-auto p-6 md:p-12">
        <div className="max-w-6xl mx-auto space-y-12">
          
          {/* AI CONCIERGE SECTION */}
          <div className="bg-merlot/5 p-6 rounded-sm border border-merlot/10">
             <div className="flex justify-between items-start mb-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-merlot text-linen rounded-full"><Sparkles size={20} /></div>
                  <div>
                    <h3 className="text-lg font-serif text-merlot">Concierge Service</h3>
                    <p className="text-sm text-merlot/70">Describe your mood. We will search for the perfect real-world pairing.</p>
                  </div>
                </div>
                <button 
                  onClick={() => setShowConcierge(!showConcierge)}
                  className="text-sm underline text-merlot hover:text-eucalyptus"
                >
                  {showConcierge ? 'Hide' : 'Show'}
                </button>
             </div>
             
             {showConcierge && (
               <div className="mt-4 flex flex-col md:flex-row gap-4">
                  <input 
                    type="text"
                    placeholder="e.g. A cozy winter evening by the fire..."
                    className="flex-1 border border-merlot/20 rounded-sm px-4 py-3 bg-white focus:outline-none focus:border-merlot"
                    value={moodInput}
                    onChange={(e) => setMoodInput(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleConciergeSuggest()}
                  />
                  <Button 
                    onClick={handleConciergeSuggest}
                    disabled={!moodInput || isConciergeLoading}
                    className="md:w-48 flex justify-center"
                  >
                    {isConciergeLoading ? <Loader2 className="animate-spin" /> : 'Consult Sommelier'}
                  </Button>
               </div>
             )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* WINE SECTION */}
            <div className="space-y-6">
              <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 bg-merlot/5 rounded-full text-merlot"><Wine size={24} /></div>
                  <h3 className="text-xl font-serif text-merlot">1. Select the Wine</h3>
              </div>
              
              <div className="bg-white p-6 rounded-sm shadow-sm border border-merlot/5">
                  <label className="block text-sm font-medium text-merlot/70 mb-2">Wine Selection</label>
                  <textarea 
                    className="w-full border border-merlot/20 rounded-sm p-3 mb-4 focus:ring-1 focus:ring-merlot focus:border-merlot outline-none min-h-[100px] bg-linen/10"
                    placeholder="Enter a specific wine or let the concierge suggest one..."
                    value={wineDesc}
                    onChange={(e) => setWineDesc(e.target.value)}
                  />
                  <Button 
                    onClick={() => generateImage('wine', wineDesc)}
                    disabled={!wineDesc || isWineLoading}
                    className="w-full flex items-center justify-center gap-2"
                  >
                    {isWineLoading ? <Loader2 className="animate-spin" /> : <Wand2 size={18} />}
                    {isWineLoading ? 'Developing...' : 'Visualize Bottle'}
                  </Button>
              </div>

              <div className="aspect-[3/4] bg-merlot/5 rounded-sm overflow-hidden flex items-center justify-center border border-merlot/10 relative">
                  <img 
                    src={wineImage || WINE_PLACEHOLDER} 
                    alt="Wine Preview" 
                    className={`w-full h-full object-cover transition-all duration-700 ${isWineLoading ? 'blur-sm scale-105' : 'blur-0 scale-100'}`} 
                  />
                  {isWineLoading && (
                    <div className="absolute inset-0 flex items-center justify-center bg-black/20 backdrop-blur-[2px]">
                      <div className="text-linen text-center">
                        <Loader2 className="animate-spin mx-auto mb-2" size={32} />
                        <span className="font-serif">Sourcing vintage...</span>
                      </div>
                    </div>
                  )}
              </div>
            </div>

            {/* FLOWER SECTION */}
            <div className="space-y-6">
              <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 bg-merlot/5 rounded-full text-merlot"><Flower2 size={24} /></div>
                  <h3 className="text-xl font-serif text-merlot">2. Choose the Blooms</h3>
              </div>
              
              <div className="bg-white p-6 rounded-sm shadow-sm border border-merlot/5">
                  <label className="block text-sm font-medium text-merlot/70 mb-2">Floral Arrangement</label>
                  <textarea 
                    className="w-full border border-merlot/20 rounded-sm p-3 mb-4 focus:ring-1 focus:ring-merlot focus:border-merlot outline-none min-h-[100px] bg-linen/10"
                    placeholder="Enter flower types or let the concierge suggest..."
                    value={flowerDesc}
                    onChange={(e) => setFlowerDesc(e.target.value)}
                  />
                  <Button 
                    onClick={() => generateImage('flower', flowerDesc)}
                    disabled={!flowerDesc || isFlowerLoading}
                    className="w-full flex items-center justify-center gap-2"
                  >
                    {isFlowerLoading ? <Loader2 className="animate-spin" /> : <Wand2 size={18} />}
                    {isFlowerLoading ? 'Arranging...' : 'Visualize Blooms'}
                  </Button>
              </div>

              <div className="aspect-[3/4] bg-merlot/5 rounded-sm overflow-hidden flex items-center justify-center border border-merlot/10 relative">
                  <img 
                    src={flowerImage || FLOWER_PLACEHOLDER} 
                    alt="Flower Preview" 
                    className={`w-full h-full object-cover transition-all duration-700 ${isFlowerLoading ? 'blur-sm scale-105' : 'blur-0 scale-100'}`} 
                  />
                  {isFlowerLoading && (
                    <div className="absolute inset-0 flex items-center justify-center bg-black/20 backdrop-blur-[2px]">
                      <div className="text-linen text-center">
                        <Loader2 className="animate-spin mx-auto mb-2" size={32} />
                        <span className="font-serif">Selecting stems...</span>
                      </div>
                    </div>
                  )}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="p-6 border-t border-merlot/10 bg-linen flex justify-end gap-4">
        <Button variant="ghost" onClick={onClose}>Cancel</Button>
        <Button 
          onClick={handleCreatePairing}
        >
          Create & Add to Cart ($105.00)
        </Button>
      </div>
    </div>
  );
};