export interface EditorialPhoto {
  src: string;
  caption: {
    it: string;
    en: string;
  };
}

const seafoodStartersGallery: EditorialPhoto[] = [
  {
    src: '/images/dishes/raw-seafood/crudo-di-mare-misto.webp',
    caption: {
      it: 'Gran Crudo di Mare Misto con Scampi & Gamberi Rossi',
      en: 'Grand Mixed Raw Seafood Platter with Langoustines & Red Prawns',
    },
  },
  {
    src: '/images/dishes/raw-seafood/plateau-ostriche-fine-de-claire.webp',
    caption: {
      it: 'Plateau di Ostriche Fine de Claire su Ghiaccio',
      en: 'Plateau of Fine de Claire Oysters on Shaved Ice',
    },
  },
  {
    src: '/images/dishes/raw-seafood/gran-plateau-reale-mare.webp',
    caption: {
      it: 'Gran Plateau Reale dei Tre Fratelli con Frutti di Mare',
      en: 'Tre Fratelli Royal Seafood Plateau on Ice',
    },
  },
];

export const subsectionEditorialGalleries: Record<string, EditorialPhoto[]> = {
  // ── Antipasti di Terra ──
  'anti-terra': [
    {
      src: '/images/gallery/affettato-misto-gnocco-fritto.webp',
      caption: {
        it: 'Affettato Misto Nostrano con Gnocco Fritto Caldo',
        en: 'Artisanal Italian Cured Meats Platter with Warm Gnocco Fritto',
      },
    },
    {
      src: '/images/gallery/tagliere-formaggi-fichi-india.webp',
      caption: {
        it: 'Formaggi Misti Selezionati con Fichi d’India, Agrumi & Olive',
        en: 'Mixed Selected Italian Cheeses with Prickly Pears, Citrus & Olives',
      },
    },
    {
      src: '/images/gallery/tagliere-formaggi-piatto-blu.webp',
      caption: {
        it: 'Gran Tagliere di Formaggi con Pomodori Secchi & Olive',
        en: 'Artisanal Cheese Board with Sun-Dried Tomatoes & Olives',
      },
    },
  ],

  // ── Antipasti di Mare & Crudité ──
  'anti-mare': seafoodStartersGallery,
  'raw-crudite': seafoodStartersGallery,

  // ── Specialità al Forno & Paella ──
  'primi-crosta': [
    {
      src: '/images/gallery/paella-di-mare-padella.webp',
      caption: {
        it: 'Paella di Pesce x2 Persone con Scampi & Gamberoni',
        en: 'Traditional Seafood Paella for 2 with Scampi & Prawns',
      },
    },
  ],

  // ── Primi di Mare ──
  'primi-mare': [
    {
      src: '/images/dishes/primi-piatti/paccheri-artigianali-frutti-mare.webp',
      caption: {
        it: 'Paccheri Artigianali ai Frutti di Mare Freschi',
        en: 'Artisanal Paccheri with Fresh Mediterranean Shellfish',
      },
    },
    {
      src: '/images/dishes/primi-piatti/spaghetti-chitarra-allo-scoglio.webp',
      caption: {
        it: 'Spaghetti alla Chitarra allo Scoglio Tradizionale',
        en: 'Chitarra Spaghetti with Coastal Shellfish & Calamari',
      },
    },
    {
      src: '/images/dishes/primi-piatti/calamarata-astice-mediterraneo.webp',
      caption: {
        it: 'Calamarata all’Astice del Mediterraneo & Datterini',
        en: 'Calamarata Pasta with Whole Lobster & Sweet Datterini',
      },
    },
  ],

  // ── Carni Pregiate ──
  'sec-terra': [
    {
      src: '/images/dishes/secondi-piatti/bistecca-fiorentina-chianina.webp',
      caption: {
        it: 'Bistecca alla Fiorentina di Chianina alla Brace di Quercia',
        en: 'Tuscan Chianina Fiorentina T-Bone on Oak Embers',
      },
    },
    {
      src: '/images/dishes/secondi-piatti/grigliata-carni-nobili-sfrigolante.webp',
      caption: {
        it: 'Grigliata Mista di Carni Nobili Selezionate',
        en: 'Mixed Grill of Prime Butcher Cuts and Sausages',
      },
    },
    {
      src: '/images/dishes/secondi-piatti/cotoletta-alla-milanese.webp',
      caption: {
        it: 'Cotoletta alla Milanese Tradizionale con Osso',
        en: 'Traditional Bone-In Milanese Veal Cutlet',
      },
    },
  ],

  // ── Pesce Fresco ──
  'sec-pesce': [
    {
      src: '/images/gallery/grigliata-mista-pesce-trio.webp',
      caption: {
        it: 'Grigliata Mista di Pesce Fresco del Giorno',
        en: 'Fresh Daily Mixed Mediterranean Seafood Grill',
      },
    },
    {
      src: '/images/dishes/secondi-piatti/astice-gamberoni-alla-brace.webp',
      caption: {
        it: 'Astice & Gamberoni Reali alla Griglia',
        en: 'Grilled Royal Lobster & King Prawns',
      },
    },
    {
      src: '/images/dishes/secondi-piatti/grigliata-mista-pesce-calamari.webp',
      caption: {
        it: 'Grigliata Mista del Mare con Calamari & Gamberi',
        en: 'Mixed Catch Seafood Grill with Calamari & Prawns',
      },
    },
  ],

  // ── Pizze Tradizionali ──
  'piz-classiche': [
    {
      src: '/images/gallery/pizza-tre-fratelli-dettaglio.webp',
      caption: {
        it: 'Pizza Tre Fratelli con Crudo, Rucola, Grana & Pomodorini',
        en: 'Tre Fratelli Signature Pizza with Parma Ham, Rocket & Grana',
      },
    },
    {
      src: '/images/dishes/pizza/pizza-margherita-crudo-cornicione.webp',
      caption: {
        it: 'Pizza Margherita Verace con Cornicione a Canotto',
        en: 'Authentic Neapolitan Margherita with Puffy Crust',
      },
    },
    {
      src: '/images/dishes/pizza/pizza-salsiccia-friarielli.webp',
      caption: {
        it: 'Pizza con Salsiccia Nostrana & Friarielli Napoletani',
        en: 'Neapolitan Sourdough Pizza with Sausage & Wild Friarielli',
      },
    },
  ],

  // ── Grandi Insalatone ──
  'con-insalatone': [
    {
      src: '/images/gallery/insalata-straccetti-manzo.webp',
      caption: {
        it: 'Insalatona di Carne con Bufala & Scaglie di Formaggio',
        en: 'Beef Strips, Buffalo Mozzarella & Shaved Cheese Salad',
      },
    },
    {
      src: '/images/dishes/contorni-insalate/insalata-mediterranea-parmigiano.webp',
      caption: {
        it: 'Insalata Mediterranea con Scaglie di Parmigiano Reggiano',
        en: 'Mediterranean Garden Salad with Parmigiano Flakes',
      },
    },
    {
      src: '/images/dishes/contorni-insalate/insalata-mare-adriatico.webp',
      caption: {
        it: 'Insalata di Mare Fresca con Calamari & Polpo',
        en: 'Fresh Seafood Salad with Squid and Marinated Octopus',
      },
    },
  ],

  // ── Dolci Artigianali ──
  'des-dolci': [
    {
      src: '/images/dishes/dolci-tiramisu-cannoli.jpg',
      caption: {
        it: 'Tiramisù Tradizionale all’Espresso & Cannoli Siciliani',
        en: 'Traditional Espresso Tiramisù & Sicilian Cannoli',
      },
    },
  ],
};
