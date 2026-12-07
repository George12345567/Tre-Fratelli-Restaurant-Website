import type { LocalizedText } from './types';

export type KitchenGalleryCategory = 'all' | 'antipasti' | 'seafood-paella' | 'pizza-salads';

export interface KitchenGalleryPhoto {
  id: string;
  src: string;
  category: Exclude<KitchenGalleryCategory, 'all'>;
  categoryLabel: LocalizedText;
  title: LocalizedText;
  caption: LocalizedText;
  menuHref: '/menu/antipasti' | '/menu/primi-piatti' | '/menu/secondi-piatti' | '/menu/pizze' | '/menu/contorni';
  menuLinkLabel: LocalizedText;
  objectPosition?: 'center' | 'top';
  featuredOnHome?: boolean;
}

export const kitchenGalleryCategories: {
  id: KitchenGalleryCategory;
  label: LocalizedText;
}[] = [
  { id: 'all', label: { it: 'Tutte le Foto', en: 'All Photos' } },
  { id: 'antipasti', label: { it: 'Antipasti & Taglieri', en: 'Starters & Boards' } },
  { id: 'seafood-paella', label: { it: 'Mare, Grigliate & Paella', en: 'Seafood & Paella' } },
  { id: 'pizza-salads', label: { it: 'Pizze & Insalatone', en: 'Pizza & Salads' } },
];

export const kitchenGalleryPhotos: KitchenGalleryPhoto[] = [
  {
    id: 'real-sala-grigliata-mare',
    src: '/images/gallery/sala-servizio-grigliata-mare.webp',
    category: 'seafood-paella',
    categoryLabel: { it: 'Ospitalità & Mare', en: 'Hospitality & Seafood' },
    title: {
      it: 'Servizio in Sala · Grigliata Mista di Pesce',
      en: 'Dining Room Hospitality · Mixed Seafood Grill',
    },
    caption: {
      it: 'Tre generose portate di grigliata mista di pesce pronte per essere servite ai tavoli della nostra sala.',
      en: 'Three generous mixed grilled seafood platters carried fresh from the kitchen to our dining room tables.',
    },
    menuHref: '/menu/secondi-piatti',
    menuLinkLabel: { it: 'Vedi Secondi di Pesce', en: 'View Seafood Mains' },
    objectPosition: 'top',
    featuredOnHome: true,
  },
  {
    id: 'real-grigliata-pesce-trio',
    src: '/images/gallery/grigliata-mista-pesce-trio.webp',
    category: 'seafood-paella',
    categoryLabel: { it: 'Secondi di Mare', en: 'Grilled Seafood' },
    title: {
      it: 'Trio di Grigliata Mista del Mediterraneo',
      en: 'Trio of Mediterranean Mixed Seafood Grills',
    },
    caption: {
      it: 'Filetti di pesce alla piastra, scampi, gamberoni, seppie e calamari serviti con limone e frutta fresca.',
      en: 'Chargrilled fish fillets, langoustines, king prawns, and tender squid served with lemon and fresh fruit.',
    },
    menuHref: '/menu/secondi-piatti',
    menuLinkLabel: { it: 'Scopri i Secondi', en: 'Explore Mains' },
    featuredOnHome: true,
  },
  {
    id: 'real-paella-padella',
    src: '/images/gallery/paella-di-mare-padella.webp',
    category: 'seafood-paella',
    categoryLabel: { it: 'Specialità di Mare', en: 'Seafood Specialty' },
    title: {
      it: 'Paella di Pesce in Padella con Scampi & Gamberoni',
      en: 'Traditional Pan Seafood Paella with Scampi & Prawns',
    },
    caption: {
      it: 'Riso allo zafferano preparato espresso con scampi interi, gamberi, calamari, cozze e piselli dolci.',
      en: 'Saffron-infused rice cooked to order in the pan with whole scampi, prawns, squid, mussels, and sweet peas.',
    },
    menuHref: '/menu/primi-piatti',
    menuLinkLabel: { it: 'Vedi nei Primi Piatti', en: 'View in Primi Piatti' },
    featuredOnHome: true,
  },
  {
    id: 'real-pizze-tre-fratelli-pass',
    src: '/images/gallery/pizze-tre-fratelli-pass.webp',
    category: 'pizza-salads',
    categoryLabel: { it: 'Forno a Legna', en: 'Wood-Fired Oven' },
    title: {
      it: 'Pizze Tre Fratelli Appena Sfornate',
      en: 'Signature Tre Fratelli Pizzas Fresh from the Oven',
    },
    caption: {
      it: 'Tre pizze Tre Fratelli al pass con prosciutto crudo, rucola fresca, scaglie di grana e pomodorini.',
      en: 'Three Tre Fratelli house pizzas at the pass topped with prosciutto crudo, wild rocket, shaved grana, and cherry tomatoes.',
    },
    menuHref: '/menu/pizze',
    menuLinkLabel: { it: 'Vai alle Pizze', en: 'View Wood-Fired Pizzas' },
    featuredOnHome: true,
  },
  {
    id: 'real-affettato-gnocco-fritto',
    src: '/images/gallery/affettato-misto-gnocco-fritto.webp',
    category: 'antipasti',
    categoryLabel: { it: 'Antipasti di Terra', en: 'Land Starters' },
    title: {
      it: 'Affettato Misto con Gnocco Fritto Caldo',
      en: 'Cured Meats Board with Warm Gnocco Fritto',
    },
    caption: {
      it: 'Tagliere rotondo con prosciutto crudo, bresaola, salame, pancetta tesa e gnocco fritto dorato al centro.',
      en: 'Wooden sharing board of prosciutto crudo, bresaola, salami, pancetta, and warm golden gnocco fritto.',
    },
    menuHref: '/menu/antipasti',
    menuLinkLabel: { it: 'Vedi negli Antipasti', en: 'View in Antipasti' },
    featuredOnHome: true,
  },
  {
    id: 'real-tagliere-formaggi-fichi',
    src: '/images/gallery/tagliere-formaggi-fichi-india.webp',
    category: 'antipasti',
    categoryLabel: { it: 'Antipasti & Formaggi', en: 'Cheese Selection' },
    title: {
      it: 'Formaggi Misti con Fichi d’India, Agrumi & Olive',
      en: 'Mixed Italian Cheeses with Prickly Pears, Citrus & Olives',
    },
    caption: {
      it: 'Selezione di formaggi freschi e stagionati con gorgonzola, brie, provolone, fichi d’India e olive verdi.',
      en: 'Selection of fresh and aged cheeses including gorgonzola, brie, and provolone with prickly pears and green olives.',
    },
    menuHref: '/menu/antipasti',
    menuLinkLabel: { it: 'Vedi Antipasti', en: 'View Antipasti' },
    featuredOnHome: true,
  },
  {
    id: 'real-tagliere-formaggi-blu',
    src: '/images/gallery/tagliere-formaggi-piatto-blu.webp',
    category: 'antipasti',
    categoryLabel: { it: 'Antipasti & Formaggi', en: 'Cheese Selection' },
    title: {
      it: 'Gran Tagliere di Formaggi con Pomodori Secchi & Olive',
      en: 'Artisanal Cheese Platter with Sun-Dried Tomatoes & Olives',
    },
    caption: {
      it: 'Piatto blu ceramico con scaglie di grana, erborinati, formaggi semistagionati, radicchio e frutta di stagione.',
      en: 'Blue ceramic platter of aged grana chunks, blue cheese, semi-aged slices, radicchio, and seasonal fruit.',
    },
    menuHref: '/menu/antipasti',
    menuLinkLabel: { it: 'Vedi negli Antipasti', en: 'View in Antipasti' },
  },
  {
    id: 'real-paella-servizio',
    src: '/images/gallery/paella-di-mare-servizio.webp',
    category: 'seafood-paella',
    categoryLabel: { it: 'Specialità da Condividere', en: 'Sharing Dish' },
    title: {
      it: 'Paella di Pesce x2 Persone · Pronta al Servizio',
      en: 'Seafood Paella for Two · Ready to Serve',
    },
    caption: {
      it: 'Padella fumante servita con posate d’ottone per condividere a centro tavola tutto il profumo del mare.',
      en: 'Steaming paella pan presented with brass serving spoons for generous table sharing.',
    },
    menuHref: '/menu/primi-piatti',
    menuLinkLabel: { it: 'Scopri i Primi', en: 'Explore Primi Piatti' },
  },
  {
    id: 'real-pizza-tre-fratelli-dettaglio',
    src: '/images/gallery/pizza-tre-fratelli-dettaglio.webp',
    category: 'pizza-salads',
    categoryLabel: { it: 'Pizze Signature', en: 'Signature Pizza' },
    title: {
      it: 'Pizza Tre Fratelli · Dettaglio degli Ingredienti',
      en: 'Tre Fratelli House Pizza · Close-Up',
    },
    caption: {
      it: 'Base croccante cotta a legna guarnita a crudo con fior di latte, prosciutto crudo, rucola, grana e datterini.',
      en: 'Crisp wood-baked base finished fresh with mozzarella, prosciutto crudo, arugula, shaved grana, and sweet tomatoes.',
    },
    menuHref: '/menu/pizze',
    menuLinkLabel: { it: 'Vedi tutte le Pizze', en: 'View All Pizzas' },
  },
  {
    id: 'real-affettato-gnocco-alto',
    src: '/images/gallery/affettato-misto-gnocco-fritto-alto.webp',
    category: 'antipasti',
    categoryLabel: { it: 'Antipasti di Terra', en: 'Land Starters' },
    title: {
      it: 'Tagliere di Salumi Nostrani & Gnocco Fritto Dorato',
      en: 'Italian Cold Cuts & Golden Gnocco Fritto Platter',
    },
    caption: {
      it: 'Vista dall’alto del tagliere tradizionale con salumi affettati al momento e cuscinetti caldi di pasta fritta.',
      en: 'Top view of freshly sliced cured meats arranged around warm puffed gnocco fritto.',
    },
    menuHref: '/menu/antipasti',
    menuLinkLabel: { it: 'Scopri gli Antipasti', en: 'Explore Antipasti' },
  },
  {
    id: 'real-insalata-manzo-alto',
    src: '/images/gallery/insalata-straccetti-manzo-alto.webp',
    category: 'pizza-salads',
    categoryLabel: { it: 'Le Grandi Insalatone', en: 'Grand Meal Salads' },
    title: {
      it: 'Insalatona di Carne con Bufala & Scaglie di Grana',
      en: 'Warm Beef, Buffalo Mozzarella & Shaved Grana Salad',
    },
    caption: {
      it: 'Straccetti di manzo glassati all’aceto balsamico con mozzarella, scaglie di formaggio, lattuga fresca e agrumi.',
      en: 'Balsamic-glazed seared beef strips with diced mozzarella, aged cheese slices, crisp lettuce, and fresh citrus.',
    },
    menuHref: '/menu/contorni',
    menuLinkLabel: { it: 'Vedi Insalatone', en: 'View Grand Salads' },
  },
  {
    id: 'real-insalata-manzo-angolata',
    src: '/images/gallery/insalata-straccetti-manzo-angolata.webp',
    category: 'pizza-salads',
    categoryLabel: { it: 'Le Grandi Insalatone', en: 'Grand Meal Salads' },
    title: {
      it: 'Insalatona di Manzo · Piatto Unico della Cucina',
      en: 'Hearty Beef Strips Salad · Single-Plate Specialty',
    },
    caption: {
      it: 'Servita espressa in ciotola con manzo tenero, dadini di mozzarella fresca, foglie croccanti e frutta fresca.',
      en: 'Served fresh in a generous bowl with tender beef strips, buffalo mozzarella cubes, crisp greens, and fruit.',
    },
    menuHref: '/menu/contorni',
    menuLinkLabel: { it: 'Vedi Contorni & Insalate', en: 'View Sides & Salads' },
  },
];
