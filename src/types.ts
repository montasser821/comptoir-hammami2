export interface Product {
  id: string;
  name: string;
  category: 'sanitaire' | 'carrelage' | 'materiaux' | 'plomberie_chauffage' | 'quincaillerie';
  price: number; // Prix public estimé en TND (Dinars tunisiens)
  unit: string; // m², pièce, sac, boîte, etc.
  description: string;
  image: string;
  features: string[];
  specs: { [key: string]: string };
  stockStatus: 'En Stock' | 'Sur Commande' | 'Stock Limité';
  brand: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedSpec?: string;
}

export interface QuoteRequest {
  id: string;
  reference: string;
  clientName: string;
  clientPhone: string;
  clientEmail: string;
  clientType: 'particulier' | 'professionnel';
  comments: string;
  items: CartItem[];
  totalAmount: number;
  status: 'En attente' | 'Offre envoyée' | 'Signé' | 'Annulé';
  date: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company?: string;
  text: string;
  rating: number;
  avatarUrl: string;
  isGoogleVerified: boolean;
  date: string;
}

export interface PortfolioItem {
  id: string;
  title: string;
  category: string;
  description: string;
  beforeImage: string;
  afterImage: string;
  location: string;
  duration: string;
  clientReview?: string;
}

export interface BlogPost {
  id: string;
  title: string;
  category: string;
  summary: string;
  content: string;
  author: string;
  readTime: string;
  date: string;
  image: string;
}

export interface FAQItem {
  question: string;
  answer: string;
  category: string;
}
