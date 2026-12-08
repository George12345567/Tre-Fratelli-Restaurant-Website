import type { LocalizedText } from './types';

export type KitchenGalleryCategory = 'all' | 'antipasti' | 'seafood-paella' | 'pizza-salads';

export interface KitchenGalleryPhoto {
  id: string;
  src: string;
  category: Exclude<KitchenGalleryCategory, 'all'>;
  title: LocalizedText;
  objectPosition?: 'center' | 'top';
}

export const kitchenGalleryCategories: {
  id: KitchenGalleryCategory;
  label: LocalizedText;
}[] = [
  { id: 'all', label: { it: 'Tutte le Foto', en: 'All Photos' } },
  { id: 'antipasti', label: { it: 'Antipasti & Formaggi', en: 'Starters & Cheeses' } },
  { id: 'seafood-paella', label: { it: 'Mare, Grigliate & Paella', en: 'Seafood & Paella' } },
  { id: 'pizza-salads', label: { it: 'Pizze & Insalatone', en: 'Pizza & Salads' } },
];

export const kitchenGalleryPhotos: KitchenGalleryPhoto[] = [
  {
    id: 'real-sala-grigliata-mare',
    src: '/images/gallery/sala-servizio-grigliata-mare.webp',
    category: 'seafood-paella',
    title: {
      it: 'Servizio in Sala · Grigliata Mista di Pesce',
      en: 'Dining Room Hospitality · Mixed Seafood Grill',
    },
    objectPosition: 'top',
  },
  {
    id: 'real-grigliata-pesce-trio',
    src: '/images/gallery/grigliata-mista-pesce-trio.webp',
    category: 'seafood-paella',
    title: {
      it: 'Trio di Grigliata Mista del Mediterraneo',
      en: 'Trio of Mediterranean Mixed Seafood Grills',
    },
  },
  {
    id: 'real-paella-padella',
    src: '/images/gallery/paella-di-mare-padella.webp',
    category: 'seafood-paella',
    title: {
      it: 'Paella di Pesce in Padella con Scampi & Gamberoni',
      en: 'Traditional Pan Seafood Paella with Scampi & Prawns',
    },
  },
  {
    id: 'real-pizza-tre-fratelli',
    src: '/images/gallery/pizza-tre-fratelli-dettaglio.webp',
    category: 'pizza-salads',
    title: {
      it: 'Pizza Tre Fratelli con Crudo, Rucola, Grana & Pomodorini',
      en: 'Signature Tre Fratelli Pizza with Prosciutto, Arugula & Grana',
    },
  },
  {
    id: 'real-affettato-gnocco-fritto',
    src: '/images/gallery/affettato-misto-gnocco-fritto.webp',
    category: 'antipasti',
    title: {
      it: 'Affettato Misto con Gnocco Fritto Caldo',
      en: 'Cured Meats Board with Warm Gnocco Fritto',
    },
  },
  {
    id: 'real-tagliere-formaggi-fichi',
    src: '/images/gallery/tagliere-formaggi-fichi-india.webp',
    category: 'antipasti',
    title: {
      it: 'Formaggi Misti con Fichi d’India, Agrumi & Olive',
      en: 'Mixed Italian Cheeses with Prickly Pears, Citrus & Olives',
    },
  },
  {
    id: 'real-tagliere-formaggi-blu',
    src: '/images/gallery/tagliere-formaggi-piatto-blu.webp',
    category: 'antipasti',
    title: {
      it: 'Gran Tagliere di Formaggi con Pomodori Secchi & Olive',
      en: 'Artisanal Cheese Platter with Sun-Dried Tomatoes & Olives',
    },
  },
  {
    id: 'real-insalata-straccetti-manzo',
    src: '/images/gallery/insalata-straccetti-manzo.webp',
    category: 'pizza-salads',
    title: {
      it: 'Insalatona di Carne con Bufala & Scaglie di Grana',
      en: 'Warm Beef, Buffalo Mozzarella & Shaved Grana Salad',
    },
  },
];
