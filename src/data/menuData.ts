import { MenuItem } from '../types';

export const menuData: MenuItem[] = [
  // Clover Sets
  {
    id: 'clover-set-green',
    name: 'Green Clover Set',
    description: 'Beautiful clover-themed jewelry set featuring necklace and bracelet in elegant green tones',
    basePrice: 2500,
    category: 'clover-sets',
    popular: true,
    featured: true,
    available: true,
    stock: 15,
    materials: ['925 Silver', 'Green Enamel'],
    image: null
  },
  {
    id: 'clover-set-pink',
    name: 'Pink Clover Set',
    description: 'Delicate pink clover jewelry set perfect for special occasions',
    basePrice: 2800,
    category: 'clover-sets',
    popular: true,
    available: true,
    stock: 8,
    materials: ['925 Silver', 'Pink Enamel'],
    image: null
  },
  {
    id: 'clover-set-white',
    name: 'White Clover Set',
    description: 'Classic white clover set with pearl accents for timeless elegance',
    basePrice: 3200,
    category: 'clover-sets',
    available: true,
    stock: 12,
    materials: ['925 Silver', 'White Pearl'],
    image: null
  },
  {
    id: 'clover-set-gold',
    name: 'Gold Clover Set',
    description: 'Luxurious gold-tone clover set for a premium look',
    basePrice: 3500,
    category: 'clover-sets',
    popular: true,
    available: true,
    stock: 5,
    materials: ['925 Silver', 'Gold Plating'],
    image: null
  },
  {
    id: 'clover-set-red',
    name: 'Red Clover Set',
    description: 'Bold red clover set for making a statement',
    basePrice: 2600,
    category: 'clover-sets',
    available: true,
    stock: 10,
    materials: ['925 Silver', 'Red Enamel'],
    image: null
  },
  {
    id: 'clover-set-black',
    name: 'Black Clover Set',
    description: 'Sophisticated black clover set for modern elegance',
    basePrice: 2900,
    category: 'clover-sets',
    available: true,
    stock: 7,
    materials: ['925 Silver', 'Black Rhodium'],
    image: null
  },
  {
    id: 'clover-set-silver',
    name: 'Silver Clover Set',
    description: 'Pure silver clover set with natural shine',
    basePrice: 2400,
    category: 'clover-sets',
    available: true,
    stock: 20,
    materials: ['925 Silver'],
    image: null
  },

  // Necklaces
  {
    id: 'clover-necklace-green',
    name: 'Green Clover Necklace',
    description: 'Elegant green clover pendant necklace with adjustable chain',
    basePrice: 1800,
    category: 'necklaces',
    popular: true,
    available: true,
    stock: 25,
    materials: ['925 Silver', 'Green Enamel'],
    image: null
  },
  {
    id: 'clover-necklace-pink',
    name: 'Pink Clover Necklace',
    description: 'Delicate pink clover necklace perfect for everyday wear',
    basePrice: 1900,
    category: 'necklaces',
    available: true,
    stock: 18,
    materials: ['925 Silver', 'Pink Enamel'],
    image: null
  },
  {
    id: 'clover-necklace-gold',
    name: 'Gold Clover Necklace',
    description: 'Luxurious gold-tone clover necklace for special occasions',
    basePrice: 2200,
    category: 'necklaces',
    popular: true,
    available: true,
    stock: 12,
    materials: ['925 Silver', 'Gold Plating'],
    image: null
  },

  // Bracelets
  {
    id: 'clover-bracelet-green',
    name: 'Green Clover Bracelet',
    description: 'Charming green clover bracelet with adjustable sizing',
    basePrice: 1500,
    category: 'bracelets',
    available: true,
    stock: 30,
    materials: ['925 Silver', 'Green Enamel'],
    image: null
  },
  {
    id: 'clover-bracelet-pink',
    name: 'Pink Clover Bracelet',
    description: 'Sweet pink clover bracelet for delicate wrists',
    basePrice: 1600,
    category: 'bracelets',
    popular: true,
    available: true,
    stock: 22,
    materials: ['925 Silver', 'Pink Enamel'],
    image: null
  },
  {
    id: 'clover-bracelet-silver',
    name: 'Silver Clover Bracelet',
    description: 'Classic silver clover bracelet with natural shine',
    basePrice: 1400,
    category: 'bracelets',
    available: true,
    stock: 35,
    materials: ['925 Silver'],
    image: null
  },

  // Rings
  {
    id: 'clover-ring-green',
    name: 'Green Clover Ring',
    description: 'Beautiful green clover ring with adjustable sizing',
    basePrice: 1200,
    category: 'rings',
    available: true,
    stock: 40,
    materials: ['925 Silver', 'Green Enamel'],
    image: null
  },
  {
    id: 'clover-ring-pink',
    name: 'Pink Clover Ring',
    description: 'Delicate pink clover ring for everyday elegance',
    basePrice: 1300,
    category: 'rings',
    available: true,
    stock: 28,
    materials: ['925 Silver', 'Pink Enamel'],
    image: null
  },

  // Earrings
  {
    id: 'clover-earrings-green',
    name: 'Green Clover Earrings',
    description: 'Elegant green clover stud earrings with butterfly backs',
    basePrice: 900,
    category: 'earrings',
    available: true,
    stock: 50,
    materials: ['925 Silver', 'Green Enamel'],
    image: null
  },
  {
    id: 'clover-earrings-pink',
    name: 'Pink Clover Earrings',
    description: 'Sweet pink clover earrings for a feminine touch',
    basePrice: 950,
    category: 'earrings',
    popular: true,
    available: true,
    stock: 42,
    materials: ['925 Silver', 'Pink Enamel'],
    image: null
  }
];

// Add-on categories for admin dashboard
export const addOnCategories = [
  {
    id: 'jewelry-care',
    name: 'Jewelry Care',
    description: 'Care and maintenance options for jewelry'
  },
  {
    id: 'packaging',
    name: 'Packaging',
    description: 'Gift packaging and presentation options'
  },
  {
    id: 'engraving',
    name: 'Engraving',
    description: 'Personalization and engraving services'
  }
];