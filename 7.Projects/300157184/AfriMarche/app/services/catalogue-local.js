// Catalogue local de secours (copie de api/produits.json) : utilisé si l'API n'est pas joignable
export const CATALOGUE_LOCAL = {
  "api": "AfriMarché API",
  "version": "1.0",
  "devise": "CAD",
  "miseAJour": "2026-11-28",
  "description": "Catalogue de produits 100 % africains de l'application AfriMarché (projet INF1083, Collège Boréal).",
  "categories": [
    "Épicerie",
    "Beauté",
    "Artisanat",
    "Mode"
  ],
  "produits": [
    {
      "id": 1,
      "nom": "Café Yirgacheffe",
      "pays": "Éthiopie",
      "codePays": "ET",
      "categorie": "Épicerie",
      "emoji": "☕",
      "note": 5,
      "avis": 48,
      "description": "Arabica en grains, notes florales et citronnées. Coopérative de Gedeo.",
      "formats": [
        {
          "label": "340 g",
          "prix": 18.99
        },
        {
          "label": "1 kg",
          "prix": 49.99
        }
      ]
    },
    {
      "id": 2,
      "nom": "Fleurs de bissap",
      "pays": "Sénégal",
      "codePays": "SN",
      "categorie": "Épicerie",
      "emoji": "🌺",
      "note": 4,
      "avis": 31,
      "description": "Fleurs d'hibiscus séchées pour préparer le jus de bissap.",
      "formats": [
        {
          "label": "200 g",
          "prix": 7.5
        },
        {
          "label": "500 g",
          "prix": 16.0
        }
      ]
    },
    {
      "id": 3,
      "nom": "Thé rooibos",
      "pays": "Afrique du Sud",
      "codePays": "ZA",
      "categorie": "Épicerie",
      "emoji": "🍵",
      "note": 5,
      "avis": 22,
      "description": "Infusion naturelle sans théine, douce et légèrement sucrée.",
      "formats": [
        {
          "label": "40 sachets",
          "prix": 9.25
        }
      ]
    },
    {
      "id": 4,
      "nom": "Attiéké",
      "pays": "Côte d'Ivoire",
      "codePays": "CI",
      "categorie": "Épicerie",
      "emoji": "🍚",
      "note": 4,
      "avis": 17,
      "description": "Semoule de manioc fermenté, prête en 5 minutes.",
      "formats": [
        {
          "label": "500 g",
          "prix": 6.0
        },
        {
          "label": "1 kg",
          "prix": 11.0
        }
      ]
    },
    {
      "id": 5,
      "nom": "Karité brut",
      "pays": "Burkina Faso",
      "codePays": "BF",
      "categorie": "Beauté",
      "emoji": "🧴",
      "note": 5,
      "avis": 64,
      "description": "Beurre de karité non raffiné, produit par une coopérative de femmes.",
      "formats": [
        {
          "label": "250 g",
          "prix": 14.0
        },
        {
          "label": "500 g",
          "prix": 25.0
        }
      ]
    },
    {
      "id": 6,
      "nom": "Huile d'argan",
      "pays": "Maroc",
      "codePays": "MA",
      "categorie": "Beauté",
      "emoji": "💧",
      "note": 5,
      "avis": 40,
      "description": "Huile d'argan pure pressée à froid, pour la peau et les cheveux.",
      "formats": [
        {
          "label": "100 ml",
          "prix": 22.5
        }
      ]
    },
    {
      "id": 7,
      "nom": "Savon noir africain",
      "pays": "Ghana",
      "codePays": "GH",
      "categorie": "Beauté",
      "emoji": "🧼",
      "note": 4,
      "avis": 29,
      "description": "Savon traditionnel à base de cendres de cacao et de plantain.",
      "formats": [
        {
          "label": "1 pain",
          "prix": 8.75
        },
        {
          "label": "3 pains",
          "prix": 22.0
        }
      ]
    },
    {
      "id": 8,
      "nom": "Panier Bolga",
      "pays": "Ghana",
      "codePays": "GH",
      "categorie": "Artisanat",
      "emoji": "🧺",
      "note": 5,
      "avis": 19,
      "description": "Panier tressé à la main en herbe éléphant, anses en cuir.",
      "formats": [
        {
          "label": "Moyen",
          "prix": 45.0
        },
        {
          "label": "Grand",
          "prix": 60.0
        }
      ]
    },
    {
      "id": 9,
      "nom": "Masque sculpté",
      "pays": "Mali",
      "codePays": "ML",
      "categorie": "Artisanat",
      "emoji": "🎭",
      "note": 4,
      "avis": 8,
      "description": "Masque décoratif sculpté à la main par un artisan de Bamako.",
      "formats": [
        {
          "label": "Unique",
          "prix": 65.0
        }
      ]
    },
    {
      "id": 10,
      "nom": "Tissu wax",
      "pays": "Côte d'Ivoire",
      "codePays": "CI",
      "categorie": "Mode",
      "emoji": "🧵",
      "note": 5,
      "avis": 52,
      "description": "Pagne wax 100 % coton, motifs colorés.",
      "formats": [
        {
          "label": "6 yards",
          "prix": 39.99
        },
        {
          "label": "3 yards",
          "prix": 22.0
        }
      ]
    },
    {
      "id": 11,
      "nom": "Écharpe kente",
      "pays": "Ghana",
      "codePays": "GH",
      "categorie": "Mode",
      "emoji": "🧣",
      "note": 5,
      "avis": 26,
      "description": "Étole kente tissée à la main, idéale pour les cérémonies.",
      "formats": [
        {
          "label": "Unique",
          "prix": 29.0
        }
      ]
    },
    {
      "id": 12,
      "nom": "Bracelet maasaï",
      "pays": "Kenya",
      "codePays": "KE",
      "categorie": "Mode",
      "emoji": "📿",
      "note": 4,
      "avis": 34,
      "description": "Bracelet en perles fait main par des artisanes maasaïes.",
      "formats": [
        {
          "label": "Unique",
          "prix": 12.5
        }
      ]
    },
    {
      "id": 13,
      "nom": "Piment berbéré",
      "pays": "Éthiopie",
      "codePays": "ET",
      "categorie": "Épicerie",
      "emoji": "🌶️",
      "note": 5,
      "avis": 15,
      "description": "Mélange d'épices éthiopien pour les ragoûts (wat). Pot de 120 g.",
      "formats": [
        {
          "label": "120 g",
          "prix": 8.5
        }
      ]
    },
    {
      "id": 14,
      "nom": "Sculpture Shona",
      "pays": "Zimbabwe",
      "codePays": "ZW",
      "categorie": "Artisanat",
      "emoji": "🗿",
      "note": 5,
      "avis": 6,
      "description": "Sculpture en serpentine taillée à la main par des artistes shona.",
      "formats": [
        {
          "label": "Petite",
          "prix": 55.0
        },
        {
          "label": "Moyenne",
          "prix": 95.0
        }
      ]
    }
  ],
  "artisans": [
    "Coopérative de Gedeo (Éthiopie) — café",
    "Union des femmes de Léo (Burkina Faso) — karité",
    "Coopérative Tighanimine (Maroc) — argan",
    "Tisserands de Bolgatanga (Ghana) — paniers",
    "Tisserands de Bonwire (Ghana) — kente",
    "Artisanes maasaïes de Narok (Kenya) — perles",
    "Sculpteurs de Tengenenge (Zimbabwe) — pierre"
  ]
};
