import { Pairing, Product } from './types';

export const SENTIMENTS = ['Romance', 'Sympathy', 'Celebration', 'Self-Care'];

// Real-world luxury wines with high-quality static images
const WINES: Product[] = [
  {
    id: 'w1',
    name: 'Opus One 2018',
    category: 'wine',
    price: 36500,
    image: 'https://images.unsplash.com/photo-1584916201218-f4242ceb4809?q=80&w=1000&auto=format&fit=crop', // Dark moody red wine
    attributes: { body: 'Full', tannins: 'Velvety', acidity: 'Balanced' },
    description: 'A symphony of structured elegance, offering a harmonious aromatic balance of rich dark cassis, crushed black cherries, and delicate stems of roses, grounded by notes of earthy forest floor and black truffle.'
  },
  {
    id: 'w2',
    name: 'Cloudy Bay Sauvignon Blanc 2023',
    category: 'wine',
    price: 4200,
    image: 'https://images.unsplash.com/photo-1585553616435-2dc0a54e271d?q=80&w=1000&auto=format&fit=crop', // Crisp white wine
    attributes: { body: 'Light', tannins: 'None', acidity: 'High' },
    description: 'An electrifying expression of Marlborough terroir, vibrant and intense with zesty notes of kaffir lime, juicy grapefruit, and ripe nectarine, finishing with a crisp, mineral-driven persistence.'
  },
  {
    id: 'w3',
    name: 'Whispering Angel Rosé 2022',
    category: 'wine',
    price: 3200,
    image: 'https://images.unsplash.com/photo-1589340177057-d2c384654068?q=80&w=1000&auto=format&fit=crop', // Rosé bottle
    attributes: { body: 'Light', tannins: 'Low', acidity: 'Fresh' },
    description: 'The quintessential Côtes de Provence Rosé, evoking the spirit of the French Riviera. A delicate palate of fresh strawberries and white peach, finishing with a whisper of citrus zest and saline minerality.'
  },
  {
    id: 'w4',
    name: 'Caymus Napa Valley Cabernet 2020',
    category: 'wine',
    price: 9500,
    image: 'https://images.unsplash.com/photo-1474722883778-792e7990302f?q=80&w=1000&auto=format&fit=crop', // Rich grapes/wine
    attributes: { body: 'Full', tannins: 'Soft', acidity: 'Low' },
    description: 'A bold, opulent Napa icon characterized by its signature velvety texture. Exploding with layers of ripe dark cherry, lush blackberry jam, and cocoa, framed by subtle notes of warm vanilla and toasted oak.'
  }
];

// Specific real-world botanicals with high-quality static images
const FLOWERS: Product[] = [
  {
    id: 'f1',
    name: 'David Austin Juliet Roses',
    category: 'flower',
    price: 8500,
    image: 'https://images.unsplash.com/photo-1496062031456-07b8f162a322?q=80&w=1000&auto=format&fit=crop', // Peach roses
    attributes: { scent: 'Tea Rose', color: 'Peach', season: 'Year-round' },
    description: 'Known as the "£3 million rose", this bloom is the epitome of romance. Its voluminous, soft peach petals unfold into a distinctive deep-cupped rosette, emitting a gentle, sophisticated tea rose fragrance.'
  },
  {
    id: 'f2',
    name: 'White Calla Lily Bundle',
    category: 'flower',
    price: 5500,
    image: 'https://images.unsplash.com/photo-1599733589736-2b4af455a298?q=80&w=1000&auto=format&fit=crop', // White Calla
    attributes: { scent: 'None', color: 'White', season: 'Spring' },
    description: 'A study in architectural elegance. These pristine, trumpet-shaped blooms stand tall with graceful curvature, symbolizing purity and rebirth in a minimalist, modern arrangement.'
  },
  {
    id: 'f3',
    name: 'King Protea & Eucalyptus',
    category: 'flower',
    price: 6500,
    image: 'https://images.unsplash.com/photo-1507290439931-a861b5a38200?q=80&w=1000&auto=format&fit=crop', // King Protea
    attributes: { scent: 'Earthy', color: 'Pink/Green', season: 'Summer' },
    description: 'A dramatic statement piece featuring the majestic, prehistoric King Protea. Its massive, crown-like head is artfully surrounded by fragrant, silvery-green eucalyptus foliage for a bold, textural contrast.'
  },
  {
    id: 'f4',
    name: 'Sarah Bernhardt Peonies',
    category: 'flower',
    price: 7500,
    image: 'https://images.unsplash.com/photo-1563241527-3007892122d4?q=80&w=1000&auto=format&fit=crop', // Pink Peonies
    attributes: { scent: 'Sweet', color: 'Soft Pink', season: 'Late Spring' },
    description: 'A timeless classic of the floral world. These magnificent double blooms feature layers of ruffled, soft pink petals that release an intoxicating, sweet perfume, evoking the nostalgia of a lush English garden.'
  }
];

export const PAIRINGS: Pairing[] = [
  {
    id: 'p1',
    name: 'The Napa Icon',
    wine: WINES[0], // Opus One
    flower: FLOWERS[0], // Juliet Roses
    curatorNote: 'The structure of Opus One demands a floral equal. The Juliet Rose is the ultimate luxury bloom, creating a pairing of pure prestige.',
    sentiment: 'Romance',
    price: 45000,
    image: 'https://images.unsplash.com/photo-1563514227147-6d2ff63448fe?q=80&w=1000&auto=format&fit=crop' // Luxury Red Wine + Rose vibe
  },
  {
    id: 'p2',
    name: 'Pure Clarity',
    wine: WINES[1], // Cloudy Bay
    flower: FLOWERS[1], // Calla Lilies
    curatorNote: 'Zesty New Zealand Sauvignon Blanc meets the architectural lines of Calla Lilies. Clean, modern, and refreshing.',
    sentiment: 'Sympathy',
    price: 9700,
    image: 'https://images.unsplash.com/photo-1598155523122-38423fa4d6c3?q=80&w=1000&auto=format&fit=crop' // White aesthetic
  },
  {
    id: 'p3',
    name: 'Provence Sunset',
    wine: WINES[2], // Whispering Angel
    flower: FLOWERS[3], // Peonies
    curatorNote: 'A classic French pairing. The pale pink of the Rosé perfectly complements the ruffled petals of the Sarah Bernhardt Peonies.',
    sentiment: 'Celebration',
    price: 10700,
    image: 'https://images.unsplash.com/photo-1558350315-8aa00e8e4590?q=80&w=1000&auto=format&fit=crop' // Pink aesthetic
  },
  {
    id: 'p4',
    name: 'California King',
    wine: WINES[3], // Caymus
    flower: FLOWERS[2], // King Protea
    curatorNote: 'A bold, fruit-forward Cabernet needs a flower that can hold its own. The King Protea offers the scale and drama required.',
    sentiment: 'Self-Care',
    price: 16000,
    image: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?q=80&w=1000&auto=format&fit=crop' // Dark/Mood aesthetic
  }
];