import { Product, FAQItem, Testimonial, PortfolioItem, BlogPost } from "./types";

export const PRODUCTS: Product[] = [
  // SANITAIRE & ROBINETTERIE
  {
    id: "san-1",
    name: "Pack Cuvette Suspendue Premium - RAK Ceramics",
    category: "sanitaire",
    price: 849,
    unit: "Ensemble",
    description: "Pack complet comprenant une cuvette suspendue en céramique vitrifiée blanche sans bride (Rimless), un abattant ultra-plat à frein de chute soft-close, et un bâti-support encastré résistant jusqu'à 400kg avec plaque de déclenchement double touche chromée.",
    image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=600&q=80",
    features: [
      "Technologie sans bride Rimless pour une hygiène maximale",
      "Bâti-support Geberit autoportant certifié NF",
      "Économie d'eau : rinçage double touche 3L / 6L",
      "Garantie céramique 10 ans"
    ],
    specs: {
      "Marque": "RAK Ceramics",
      "Matériau": "Céramique vitrifiée",
      "Type de pose": "Suspendu",
      "Entretien": "Facilité, sans rebords"
    },
    stockStatus: "En Stock",
    brand: "RAK Ceramics"
  },
  {
    id: "san-2",
    name: "Mitigeur d'Évier Col de Cygne Extractible - Grohe",
    category: "sanitaire",
    price: 389,
    unit: "Pièce",
    description: "Mitigeur monocommande élégant avec bec tube pivotant à 360° et douchette extractible double jet. Idéal pour une cuisine contemporaine exigeante. Traitement de surface chromé brillant résistant au calcaire et aux rayures.",
    image: "https://images.unsplash.com/photo-1584622781564-1d987f7333c1?auto=format&fit=crop&w=600&q=80",
    features: [
      "Cartouche en céramique 35mm Grohe SilkMove",
      "Douchette extractible double jet (normal et pluie)",
      "Technologie anti-calcaire SpeedClean",
      "Flexible de raccordement souple inclus"
    ],
    specs: {
      "Marque": "Grohe",
      "Finition": "Chrome StarLight",
      "Garantie": "5 ans",
      "Hauteur": "38 cm"
    },
    stockStatus: "En Stock",
    brand: "Grohe"
  },
  {
    id: "san-3",
    name: "Baignoire d'Angle Acrylique Renforcée - Somocer",
    category: "sanitaire",
    price: 679,
    unit: "Pièce",
    description: "Baignoire d'angle ergonomique de fabrication tunisienne de haute qualité par Somocer. Acrylique sanitaire coulé à double paroi renforcée en fibre de verre, fond antidérapant et pieds métalliques réglables fournis.",
    image: "https://images.unsplash.com/photo-1521207418485-99c705420785?auto=format&fit=crop&w=600&q=80",
    features: [
      "Design d'angle optimisé pour les espaces moyens",
      "Excellente isolation thermique de l'eau",
      "Pieds de support et vidage automatique inclus",
      "Traitement de surface antibactérien"
    ],
    specs: {
      "Marque": "Somocer",
      "Dimensions": "140 x 140 cm",
      "Capacité": "180 Litres",
      "Matériau": "Acrylique premium"
    },
    stockStatus: "Sur Commande",
    brand: "Somocer"
  },

  // CARRELAGE & REVÊTEMENT
  {
    id: "car-1",
    name: "Grès Cérame émaillé poli Effet Marbre Blanc Carrara",
    category: "carrelage",
    price: 49.5,
    unit: "m²",
    description: "Carrelage de sol en grès cérame poli pleine masse, imitant à la perfection le marbre de Carrare blanc avec ses veines grises délicates. Finition ultra-brillante miroir (levigato) et bords rectifiés permettant des joints ultra-fins de 1mm.",
    image: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=600&q=80",
    features: [
      "Bords rectifiés pour une pose esthétique presque sans joints",
      "Finition brillante polie réfléchissant superbement la lumière",
      "Ultra-résistant aux rayures, à l'usure (PEI IV) et aux taches",
      "Nettoyage extrêmement simple"
    ],
    specs: {
      "Dimensions": "60 x 60 cm",
      "Épaisseur": "9.5 mm",
      "Origine": "Espagne (Premium Import)",
      "Conditionnement": "Boîte de 1.44 m²"
    },
    stockStatus: "En Stock",
    brand: "Porcelanosa Line"
  },
  {
    id: "car-2",
    name: "Grès Cérame Effet Parquet Naturel - Chêne Miel",
    category: "carrelage",
    price: 38.0,
    unit: "m²",
    description: "Lames de carrelage en grès cérame émaillé reproduisant le veinage chaud et la texture tactile du parquet en chêne naturel. Apporte le charme authentique du bois avec la durabilité, la résistance à l'humidité et la facilité d'entretien de la céramique.",
    image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=600&q=80",
    features: [
      "Texture structurée antidérapante fine (R10) idéale pour pièces humides et séjours",
      "Résiste aux chocs, aux talons, aux griffes d'animaux",
      "Compatible avec le chauffage au sol",
      "Pose décalée type parquet"
    ],
    specs: {
      "Dimensions": "20 x 120 cm",
      "Épaisseur": "9 mm",
      "Classe d'usure": "PEI IV (Passage intensif)",
      "Conditionnement": "Boîte de 1.20 m²"
    },
    stockStatus: "En Stock",
    brand: "Local Premium"
  },
  {
    id: "car-3",
    name: "Carrelage Extérieur Antidérapant Effet Pierre - Quartz Gris",
    category: "carrelage",
    price: 32.5,
    unit: "m²",
    description: "Carrelage extérieur robuste en grès cérame pleine masse à l'aspect pierre naturelle de quartz gris. Conçu spécialement pour supporter les fortes chaleurs d'été tunisien, le gel hivernal, le chlore des piscines et le passage de véhicules.",
    image: "https://images.unsplash.com/photo-1590381105924-c72589b9ef3f?auto=format&fit=crop&w=600&q=80",
    features: [
      "Indice antidérapant élevé R11 (idéal plage de piscine et terrasses)",
      "Traitement anti-UV (les couleurs ne ternissent pas au soleil)",
      "Ingélif et résistant aux acides et au sel",
      "Esthétique minérale haut de gamme"
    ],
    specs: {
      "Dimensions": "45 x 45 cm",
      "Épaisseur": "10.5 mm",
      "Finition": "Mate structurée",
      "Résistance": "U4 P4 E3 C2"
    },
    stockStatus: "Stock Limité",
    brand: "Somocer"
  },

  // MATÉRIAUX DE CONSTRUCTION
  {
    id: "mat-1",
    name: "Ciment Gris Supérieur CEM I 42.5R - Carthage Cement",
    category: "materiaux",
    price: 13.8,
    unit: "Sac",
    description: "Ciment portland de haute qualité à haute résistance initiale (CEM I 42.5R), idéal pour la réalisation de structures en béton armé exigeantes : dalles, poutres, poteaux, fondations. Assure une prise régulière et d'excellentes résistances mécaniques.",
    image: "https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&w=600&q=80",
    features: [
      "Prise rapide et haute résistance mécanique finale",
      "Bétonnage par temps froid ou d'éléments précontraints",
      "Conforme aux normes tunisiennes et européennes (NT 47.01 / EN 197-1)",
      "Sac scellé anti-humidité renforcé"
    ],
    specs: {
      "Marque": "Carthage Cement",
      "Poids": "50 kg",
      "Type": "Portland pur CEM I",
      "Usage": "Gros œuvre & Structures"
    },
    stockStatus: "En Stock",
    brand: "Carthage Cement"
  },
  {
    id: "mat-2",
    name: "Mortier d'Étanchéité Bi-composant Elastic - Sika-Hammami",
    category: "materiaux",
    price: 145,
    unit: "Kit",
    description: "Kit bi-composant (Poudre + Résine liquide synthétique) pour l'imperméabilisation et l'étanchéité flexible des maçonneries, terrasses, balcons, douches à l'italienne et piscines. Forme une membrane souple qui ponte les micro-fissures.",
    image: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=600&q=80",
    features: [
      "Parfaitement étanche à l'eau sous pression",
      "Très flexible, résiste aux micro-fissures du béton",
      "Peut être directement recouvert par du carrelage",
      "Application facile au pinceau, à la brosse ou à la taloche"
    ],
    specs: {
      "Marque": "Sika Tunis",
      "Conditionnement": "Kit 33 kg (25kg poudre + 8kg liquide)",
      "Consommation": "Environ 3 kg/m² pour deux couches",
      "Séchage": "24h par couche"
    },
    stockStatus: "En Stock",
    brand: "Sika"
  },
  {
    id: "mat-3",
    name: "Brique Rouge Creuse 12 Trous (8cm) - Fabrication Tunisienne",
    category: "materiaux",
    price: 0.95,
    unit: "Pièce",
    description: "Brique de terre cuite creuse traditionnelle à 12 trous, indispensable pour la construction de cloisons intérieures et de doublages de murs extérieurs en Tunisie. Offre d'excellentes propriétés isolantes thermiques et acoustiques naturelles.",
    image: "https://images.unsplash.com/photo-1584622781514-f63f73449121?auto=format&fit=crop&w=600&q=80",
    features: [
      "Terre cuite 100% naturelle cuite à haute température",
      "Bonne isolation phonique et inertie thermique pour l'été",
      "Rainures d'accroche pour enduit au mortier ou plâtre",
      "Légèreté et rapidité de mise en œuvre"
    ],
    specs: {
      "Dimensions": "30 x 20 x 8 cm",
      "Poids": "3.1 kg",
      "Résistance au feu": "Ininflammable (M0)",
      "Quantité par palette": "180 pièces"
    },
    stockStatus: "En Stock",
    brand: "Briqueterie Nationale"
  },

  // CHAUFFAGE, PLOMBERIE & CLIMATISATION
  {
    id: "plu-1",
    name: "Chaudière Murale à Condensation 24kW - Chappée",
    category: "plomberie_chauffage",
    price: 3450,
    unit: "Pièce",
    description: "Chaudière murale gaz mixte à très haute performance énergétique (condensation) de fabrication européenne par Chappée. Assure le chauffage central et l'eau chaude sanitaire micro-accumulée à température stable. Écran LCD intuitif.",
    image: "https://images.unsplash.com/photo-1621905252507-b354bc25edac?auto=format&fit=crop&w=600&q=80",
    features: [
      "Rendement exceptionnel jusqu'à 109% (économies de gaz jusqu'à 30%)",
      "Brûleur inox à prémélange total modulant de 10% à 100%",
      "Pompe de circulation modulante basse consommation intégrée",
      "Garantie corps de chauffe 5 ans, pièces 2 ans"
    ],
    specs: {
      "Marque": "Chappée (Europe)",
      "Puissance": "24 kW (Chauffage + ECS)",
      "Débit sanitaire": "14 Litres / minute",
      "Combustible": "Gaz de ville ou GPL"
    },
    stockStatus: "En Stock",
    brand: "Chappée"
  },
  {
    id: "plu-2",
    name: "Radiateur en Aluminium Blanc 10 Éléments - Fondital",
    category: "plomberie_chauffage",
    price: 320,
    unit: "Pièce",
    description: "Radiateur de chauffage central en alliage d'aluminium moulé sous pression. Modèle à haute émission thermique avec une excellente réactivité pour chauffer rapidement votre intérieur. Peinture double couche époxy blanche résistante au jaunissement.",
    image: "https://images.unsplash.com/photo-1604147706283-d7119b5b822c?auto=format&fit=crop&w=600&q=80",
    features: [
      "Alliage d'aluminium ultra-léger facilitant l'installation",
      "Conception modulaire (10 éléments assemblables ou séparables)",
      "Pression maximale de service : 16 bars",
      "Esthétique moderne et faible encombrement"
    ],
    specs: {
      "Marque": "Fondital (Italie)",
      "Entraxe": "500 mm",
      "Puissance Delta T 50K": "1350 Watts (135W par élément)",
      "Hauteur totale": "58 cm"
    },
    stockStatus: "En Stock",
    brand: "Fondital"
  },
  {
    id: "plu-3",
    name: "Couronne Tube Multicouche Isolé DN20 (26mm) - 50 mètres",
    category: "plomberie_chauffage",
    price: 245,
    unit: "Couronne",
    description: "Tuyau multicouche premium (PEX-Al-PEX) pré-isolé thermiquement avec gaine expansée. Destiné aux réseaux de distribution d'eau chaude/froide sanitaire et de chauffage central. Allie la flexibilité du plastique à la barrière anti-oxygène du métal.",
    image: "https://images.unsplash.com/photo-1581094288338-2314dddb7eed?auto=format&fit=crop&w=600&q=80",
    features: [
      "Ame en aluminium soudée en continu (zéro dilatation, conserve la forme après cintrage)",
      "Isolation thermique de 6mm évitant les pertes de chaleur et la condensation",
      "Pas de corrosion, surfaces internes lisses empêchant le tartre",
      "Certifié CSTB et ACS pour l'eau potable"
    ],
    specs: {
      "Dimensions": "Diamètre 20/26 mm",
      "Longueur": "50 mètres",
      "Pression max": "10 bars à 95°C",
      "Isolation": "Mousse PE extrudée"
    },
    stockStatus: "En Stock",
    brand: "Giacomini"
  },

  // QUINCAILLERIE & OUTILLAGE
  {
    id: "qui-1",
    name: "Perceuse Visseuse à Percussion Brushless 18V - DeWalt",
    category: "quincaillerie",
    price: 649,
    unit: "Kit",
    description: "Coffret perceuse-visseuse à percussion professionnelle DeWalt avec moteur sans charbon (Brushless) développant un couple puissant de 65 Nm. Livrée en coffret TSTAK avec 2 batteries Li-Ion 2.0Ah haute autonomie et un chargeur rapide.",
    image: "https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&w=600&q=80",
    features: [
      "Moteur Brushless (sans balais) : durée de vie multipliée par 2, 30% d'autonomie en plus",
      "Mode percussion puissant pour le perçage dans la brique, le béton léger et la pierre",
      "Mandrin métallique robuste de 13mm auto-serrant",
      "LED de travail intégrée à haute intensité lumineuse"
    ],
    specs: {
      "Marque": "DeWalt",
      "Tension": "18 Volts",
      "Vitesse max": "1750 tr/min",
      "Cadence de frappe": "29750 coups/min"
    },
    stockStatus: "En Stock",
    brand: "DeWalt"
  },
  {
    id: "qui-2",
    name: "Chaussures de Sécurité Renforcées S3 - Cofra",
    category: "quincaillerie",
    price: 135,
    unit: "Paire",
    description: "Chaussures de sécurité montantes professionnelles en cuir hydrofuge normées S3 SRC. Équipées d'un embout de protection en acier anti-écrasement (200J) et d'une semelle intercalaire en composite anti-perforation, assurant un confort optimal sur chantier.",
    image: "https://images.unsplash.com/photo-1539185441755-769473a23570?auto=format&fit=crop&w=600&q=80",
    features: [
      "Cuir italien véritable traité anti-humidité",
      "Semelle antidérapante de haut niveau SRC (huiles et graisses)",
      "Doublure interne respirante et absorbante Sany-Dry",
      "Norme européenne EN ISO 20345"
    ],
    specs: {
      "Marque": "Cofra",
      "Pointures dispos": "39 à 46",
      "Norme de protection": "S3 SRC ESD",
      "Poids": "620g (pointure 42)"
    },
    stockStatus: "En Stock",
    brand: "Cofra"
  }
];

export const FAQS: FAQItem[] = [
  {
    question: "Quels sont vos délais et zones de livraison en Tunisie ?",
    answer: "Le Comptoir Hammami livre sur l'ensemble du territoire tunisien. Pour le gros œuvre (ciment, briques, fer) et le carrelage, les livraisons s'effectuent par camion-benne ou camion-grue sous 24 à 48 heures ouvrables après validation de votre devis. Pour les articles plus légers (sanitaire, robinetterie, chauffage, quincaillerie), nous proposons une livraison rapide par transporteur partenaire sous 24 heures à Tunis, Sousse, Sfax, Nabeul et Gabès.",
    category: "Livraison & Logistique"
  },
  {
    question: "Comment fonctionne votre système de demande de devis en ligne ?",
    answer: "C'est extrêmement simple et optimisé : 1) Parcourez notre catalogue et ajoutez les articles souhaités à votre 'Panier de Devis'. 2) Pour chaque article, indiquez les quantités requises (m², sacs, kits, etc.). 3) Remplissez notre formulaire rapide (Nom, Téléphone, Email). 4) Un de nos conseillers commerciaux étudie les stocks et vous renvoie une offre chiffrée définitive (avec remises quantitatives et calcul des frais de livraison à prix coûtant) par e-mail et WhatsApp sous 2 heures ouvrables.",
    category: "Processus commercial"
  },
  {
    question: "Proposez-vous des tarifs ou des conditions préférentiels pour les professionnels du bâtiment ?",
    answer: "Oui, tout à fait ! Nous avons un programme 'Partenaire BTP' dédié aux entrepreneurs, architectes, promoteurs immobiliers et plombiers/carreleurs. En créant un compte professionnel ou en cochant l'option 'Professionnel' dans votre demande de devis, vous bénéficiez de grilles tarifaires de gros, de facilités de paiement négociées, d'un commercial dédié pour vos chantiers et d'un ordre de livraison prioritaire.",
    category: "Partenaires & Professionnels"
  },
  {
    question: "Où se trouvent vos showrooms physiques en Tunisie ?",
    answer: "Nous disposons de trois showrooms modernes pour vous présenter nos carrelages d'exception, robinetteries et sanitaires mis en situation : 1) Showroom Tunis (La Soukra, Avenue de l'Union du Maghreb Arabe), 2) Showroom Sfax (Route de Gabès, Km 3), et 3) Showroom Sousse (Zone Industrielle Akouda). Nos parcs de stockage de matériaux de construction lourds sont également situés à ces mêmes adresses pour des enlèvements directs.",
    category: "Points de Vente"
  },
  {
    question: "Vos produits sont-ils sous garantie ?",
    answer: "Absolument. La qualité est notre priorité. Toute notre robinetterie de marque (Grohe, Ideal Standard) est garantie 5 ans. Nos sanitaires RAK Ceramics et Somocer sont garantis 10 ans contre les défauts de fabrication de l'émail. Les chaudières et équipements de chauffage central disposent d'une garantie constructeur de 2 à 5 ans avec notre service après-vente (SAV) interne basé en Tunisie.",
    category: "Garantie & SAV"
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "t-1",
    name: "Mohamed Hédi Triki",
    role: "Architecte & Gérant",
    company: "Triki Design Studio (Tunis)",
    text: "En tant qu'architecte d'intérieur, j'ai besoin de réactivité et de produits irréprochables pour mes clients. Avec Comptoir Hammami, j'obtiens des devis clairs en moins de 2 heures. Le choix de grès cérame effet marbre et de robinetterie Grohe est exceptionnel, et le service livraison est d'une ponctualité rare en Tunisie.",
    rating: 5,
    avatarUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&h=150&q=80",
    isGoogleVerified: true,
    date: "Il y a 2 semaines"
  },
  {
    id: "t-2",
    name: "Kamel Ben Salem",
    role: "Promoteur Immobilier",
    company: "Bati-Evolution S.A. (Sousse)",
    text: "Nous collaborons avec Comptoir Hammami pour le gros œuvre et le second œuvre de nos résidences à El Kantaoui. Ciment Carthage, briques locales et tuyauteries multicouches Giacomini... Les volumes sont toujours disponibles, et les prix de gros négociés sont ultra-compétitifs. Un fournisseur indispensable pour notre rentabilité.",
    rating: 5,
    avatarUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&h=150&q=80",
    isGoogleVerified: true,
    date: "Il y a 1 mois"
  },
  {
    id: "t-3",
    name: "Amel Gharbi",
    role: "Particulier (Auto-constructeur)",
    text: "Nous avons entièrement refait les salles de bain et la cuisine de notre nouvelle maison à la Soukra. N'y connaissant rien, le site nous a permis de faire une simulation rapide de nos besoins. Le conseiller IA nous a aidé à calculer le nombre exact de cartons de carrelage en ajoutant les 10% de chutes. Commande validée par téléphone et livrée directement devant chez nous !",
    rating: 5,
    avatarUrl: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&h=150&q=80",
    isGoogleVerified: false,
    date: "Il y a 3 jours"
  }
];

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: "p-1",
    title: "Modernisation d'une Salle de Bain parentale à Sfax",
    category: "Sanitaire & Carrelage",
    description: "Transformation complète d'une salle de bain des années 90 en un espace de détente moderne et lumineux. Installation de carrelage grès cérame poli effet marbre de Carrare blanc sur les murs, de lames effet parquet au sol, d'une cuvette suspendue RAK Rimless et d'une robinetterie Grohe encastrée haut de gamme.",
    beforeImage: "https://images.unsplash.com/photo-1584622781564-1d987f7333c1?auto=format&fit=crop&w=800&q=80", // Will style beautifully as before/after state
    afterImage: "https://images.unsplash.com/photo-1620626011161-997c51447042?auto=format&fit=crop&w=800&q=80",
    location: "Route de Teniour, Sfax",
    duration: "8 Jours de travaux",
    clientReview: "Rendu incroyable ! Les matériaux Hammami font toute la différence. La cuvette suspendue est très facile à nettoyer et le carrelage effet marbre brille superbement."
  },
  {
    id: "p-2",
    title: "Gros Œuvre et Chauffage d'une Villa d'Architecte à Gammarth",
    category: "Matériaux & Chauffage Central",
    description: "Approvisionnement complet des fondations au second œuvre d'une villa contemporaine de 450 m². Fourniture de ciment Carthage supérieure, briques rouges locales de 12, treillis soudés, mortier d'étanchéité souple Sika pour la piscine à débordement et installation complète d'un système de chauffage central par le sol avec chaudière à condensation Chappée de 32kW.",
    beforeImage: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=800&q=80",
    afterImage: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80",
    location: "Les collines de Gammarth, Tunis",
    duration: "4 Mois d'approvisionnement",
    clientReview: "Zéro retard de livraison sur le ciment et le fer, ce qui est exceptionnel sur nos chantiers. Le chauffage au sol fonctionne parfaitement, consommation de gaz minime !"
  }
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: "b-1",
    title: "Comment choisir le bon carrelage pour sa terrasse en Tunisie ?",
    category: "Guide d'achat",
    summary: "Exposition solaire intense, passage de véhicules, chlore de piscine... Découvrez les critères incontournables (R11, PEI, résistance thermique) pour un carrelage de terrasse durable sous le climat tunisien.",
    content: `Le choix d'un carrelage extérieur pour votre terrasse en Tunisie ne doit pas se faire uniquement sur un coup de cœur esthétique. Les contraintes climatiques tunisiennes, caractérisées par un ensoleillement agressif en été et d'importants écarts thermiques, exigent des critères techniques bien spécifiques.

### 1. La sécurité avant tout : L'indice antidérapant (norme R)
Pour une terrasse extérieure, et d'autant plus si elle borde une piscine ou si elle est exposée à la pluie, vous devez impérativement opter pour un carrelage antidérapant de classe **R11** (adhérence élevée pieds chaussés) et **classe C** (pieds nus). Cela évite les glissades dangereuses pour vos enfants et vos invités.

### 2. La durabilité : La classe d'usure (norme PEI)
Le carrelage extérieur est soumis au sable abrasif soufflé par le vent et au va-et-vient constant. Choisissez au minimum un carrelage classé **PEI IV** ou **PEI V** pour garantir que le motif ou l'émaillage ne s'use pas prématurément.

### 3. La matière idéale : Le Grès Cérame Pleine Masse
C'est le matériau roi de l'extérieur. Pratiquement imperméable (taux d'absorption d'eau proche de 0), il ne craint pas le gel hivernal ni les rayons UV solaires. Contrairement à la faïence ou à la céramique basique, le grès cérame ne change pas de couleur et ne se fissure pas à cause de la dilatation thermique sous 40°C à l'ombre.

### Conseil de l'expert Comptoir Hammami :
Privilégiez les teintes claires ou naturelles (beige sable, quartz clair, pierre grise) pour vos extérieurs. Les coloris sombres emmagasinent intensément la chaleur du soleil tunisien et deviennent impossibles à piétiner pieds nus en plein mois de juillet !`,
    author: "Anis Hammami (Directeur Technique)",
    readTime: "4 min de lecture",
    date: "25 Juin 2026",
    image: "https://images.unsplash.com/photo-1590381105924-c72589b9ef3f?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "b-2",
    title: "Calculer le ciment et le sable pour vos travaux : Le guide pratique",
    category: "Tutoriel Bâtiment",
    summary: "Évitez le gaspillage et les pénuries sur votre chantier ! Apprenez à calculer simplement le nombre de sacs de ciment de 35kg ou 50kg nécessaires pour vos dalles, chapes et cloisons.",
    content: `L'une des questions les plus fréquentes posées à nos techniciens au comptoir est : « Combien de sacs de ciment dois-je acheter pour mon projet ? ». Un mauvais calcul peut bloquer vos maçons en plein coulage de dalle, ou au contraire vous laisser avec des sacs superflus qui vont prendre l'humidité et durcir inutilement.

Voici la méthode pas à pas pour ne plus vous tromper.

### 1. Comprendre le dosage standard du béton
Dans le bâtiment en Tunisie, on utilise principalement deux dosages de référence :
- **Béton de structure (fondation, poutres, dalles) :** Dosé à **350 kg/m³**. Cela signifie qu'il faut 350 kg de ciment pour fabriquer 1 mètre cube de béton frais.
- **Mortier de pose (briques, chapes de lissage) :** Dosé à **250 à 300 kg/m³** de sable.

### 2. Exemple pratique : Calcul pour une dalle de terrasse
Imaginons que vous souhaitiez couler une terrasse en béton armé de **15 m²** avec une épaisseur standard de **10 cm** (soit 0,10 mètre).

1. **Calculez le volume nécessaire en m³ :**
   *Volume = Surface x Épaisseur = 15 m² x 0,10 m = 1,5 m³*

2. **Calculez le poids de ciment requis (béton dosé à 350kg/m³) :**
   *Poids de ciment = Volume x Dosage = 1,5 m³ x 350 kg/m³ = 525 kg*

3. **Calculez le nombre de sacs de ciment :**
   - Si vous utilisez des sacs tunisiens standards de **50 kg** :
     *525 kg / 50 kg = 10,5 sacs (arrondir à 11 sacs)*
   - Si vous utilisez des sacs de **35 kg** :
     *525 kg / 35 kg = 15 sacs*

### 3. Les agrégats associés
Pour vos 11 sacs de ciment de 50kg, n'oubliez pas de commander les proportions correspondantes de sable et de gravier :
- **Sable de rivière propre :** Environ 600 litres (soit ~0.9 m³)
- **Graviers de granulométrie 15/25 :** Environ 1200 litres (soit ~1.4 m³)

*Astuce de pro : Ajoutez toujours une marge de sécurité de 5% pour compenser le tassement lors du compactage du béton !*`,
    author: "Rim El Ouaer (Ingénieure Génie Civil)",
    readTime: "5 min de lecture",
    date: "12 Juin 2026",
    image: "https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&w=600&q=80"
  }
];
