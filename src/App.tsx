import { useState, useEffect } from "react";
import {
  Phone,
  MessageSquare,
  MapPin,
  Clock,
  ShieldCheck,
  Search,
  ChevronRight,
  Filter,
  Layers,
  ShoppingBag,
  FileText,
  UserCheck,
  HelpCircle,
  Sparkles,
  BookOpen,
  Calendar,
  Lock,
  Menu,
  X,
  Plus
} from "lucide-react";
import { PRODUCTS, FAQS, TESTIMONIALS, PORTFOLIO_ITEMS, BLOG_POSTS } from "./data";
import { Product, CartItem, QuoteRequest } from "./types";
import BeforeAfter from "./components/BeforeAfter";
import AIAdvisor from "./components/AIAdvisor";
import QuoteCart from "./components/QuoteCart";
import AdminCRM from "./components/AdminCRM";

export default function App() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [activeCategory, setActiveCategory] = useState<string>("tous");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeFaqIndex, setActiveFaqIndex] = useState<number | null>(null);
  const [showAdmin, setShowAdmin] = useState(false);
  const [quoteCount, setQuoteCount] = useState(0);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [addedProductNotification, setAddedProductNotification] = useState<string | null>(null);

  // Load quotes count from localStorage to display on admin badge
  const updateQuoteCountBadge = () => {
    const stored = localStorage.getItem("comptoir_hammami_quotes");
    if (stored) {
      const qList: QuoteRequest[] = JSON.parse(stored);
      setQuoteCount(qList.length);
    } else {
      setQuoteCount(0);
    }
  };

  useEffect(() => {
    updateQuoteCountBadge();
    // Simulate first visit count tracking
    const totalViews = parseInt(localStorage.getItem("analytics_views") || "0", 10);
    localStorage.setItem("analytics_views", (totalViews + 1).toString());
  }, []);

  // Cart operations
  const handleAddProductToCart = (product: Product) => {
    setCart((prevCart) => {
      const existing = prevCart.find((item) => item.product.id === product.id);
      if (existing) {
        return prevCart.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prevCart, { product, quantity: 1 }];
    });

    // Trigger visual notification
    setAddedProductNotification(product.name);
    setTimeout(() => {
      setAddedProductNotification(null);
    }, 2500);

    // Scroll smoothly to cart if user is looking at product
    const cartEl = document.getElementById("quote-cart-section");
    if (cartEl) {
      cartEl.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleUpdateCartQuantity = (productId: string, quantity: number) => {
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.product.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const handleRemoveCartItem = (productId: string) => {
    setCart((prevCart) => prevCart.filter((item) => item.product.id !== productId));
  };

  const handleClearCart = () => {
    setCart([]);
  };

  // Filter products by category & search
  const filteredProducts = PRODUCTS.filter((p) => {
    const matchesCategory = activeCategory === "tous" || p.category === activeCategory;
    const matchesSearch =
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const scrollSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-gray-800 font-sans flex flex-col antialiased">
      
      {/* Dynamic Floating Toast Notification for added products */}
      {addedProductNotification && (
        <div className="fixed bottom-6 left-6 z-50 bg-slate-900 text-white border border-slate-800 px-5 py-3.5 rounded-xl shadow-xl flex items-center gap-3 animate-bounce">
          <div className="w-2.5 h-2.5 rounded-full bg-emerald-500"></div>
          <div className="text-xs">
            <p className="font-bold">Ajouté au panier !</p>
            <p className="text-slate-400 mt-0.5 truncate max-w-[200px]">{addedProductNotification}</p>
          </div>
        </div>
      )}

      {/* Top Notification Bar */}
      <div className="bg-blue-900 text-white/90 text-xs px-6 py-2 flex justify-between items-center border-b border-blue-950 font-medium">
        <div className="flex items-center gap-4">
          <span className="flex items-center gap-1">
            <Phone size={13} className="text-blue-300" />
            <span>Service Commercial : <a href="tel:+21670123456" className="hover:underline font-bold text-white">+216 70 123 456</a></span>
          </span>
          <span className="hidden md:flex items-center gap-1">
            <Clock size={13} className="text-blue-300" />
            <span>Lun - Sam : 08:00 - 18:00 (Non-Stop)</span>
          </span>
        </div>
        <div className="flex items-center gap-3">
          <span className="hidden sm:inline-block text-[11px] bg-blue-800 px-2.5 py-0.5 rounded-full text-blue-200">
            Showrooms : Tunis • Sfax • Sousse
          </span>
        </div>
      </div>

      {/* Navigation Header */}
      <header className="sticky top-0 z-40 bg-white border-b border-gray-100 shadow-xs">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          
          {/* Logo Brand */}
          <div className="flex items-center gap-2.5 cursor-pointer" onClick={() => scrollSection("hero-top")}>
            <div className="w-10 h-10 bg-gradient-to-br from-blue-700 to-blue-900 rounded-lg flex items-center justify-center text-white shadow-md shadow-blue-500/20">
              <span className="font-black text-lg tracking-wider">H</span>
            </div>
            <div>
              <h1 className="text-base font-black tracking-tight text-slate-900 leading-none">Comptoir Hammami</h1>
              <span className="text-[10px] font-bold text-blue-600 font-mono tracking-widest uppercase mt-0.5 block">Matériaux & Sanitaire</span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-7 text-sm font-semibold text-gray-600">
            <button onClick={() => scrollSection("catalog-section")} className="hover:text-blue-700 transition-colors cursor-pointer">Nos Produits</button>
            <button onClick={() => scrollSection("case-studies")} className="hover:text-blue-700 transition-colors cursor-pointer">Nos Réalisations</button>
            <button onClick={() => scrollSection("ai-chat-section")} className="hover:text-blue-700 transition-colors cursor-pointer flex items-center gap-1">
              <Sparkles size={14} className="text-amber-500 fill-amber-500" />
              <span>Calculateur IA</span>
            </button>
            <button onClick={() => scrollSection("quote-cart-section")} className="hover:text-blue-700 transition-colors cursor-pointer flex items-center gap-1">
              <span>Mon Devis</span>
              {cart.length > 0 && (
                <span className="bg-blue-600 text-white text-[10px] font-mono px-1.5 py-0.5 rounded-full">
                  {cart.length}
                </span>
              )}
            </button>
            <button onClick={() => scrollSection("faq-section")} className="hover:text-blue-700 transition-colors cursor-pointer">FAQ</button>
            <button onClick={() => scrollSection("contact-section")} className="hover:text-blue-700 transition-colors cursor-pointer">Contact</button>
          </nav>

          {/* Header Action Buttons */}
          <div className="flex items-center gap-3">
            {/* Toggle Admin CRM */}
            <button
              onClick={() => setShowAdmin(!showAdmin)}
              className="text-xs bg-slate-900 hover:bg-slate-800 text-white font-bold px-3.5 py-2 rounded-lg transition-all shadow-xs border border-slate-800 cursor-pointer flex items-center gap-1.5"
            >
              <Lock size={12} className="text-blue-400" />
              <span className="hidden sm:inline">Espace CRM</span>
              {quoteCount > 0 && (
                <span className="bg-blue-500 text-white text-[10px] font-mono px-1.5 py-0.5 rounded-full font-bold">
                  {quoteCount}
                </span>
              )}
            </button>

            {/* Mobile Menu Trigger */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 hover:bg-slate-50 rounded-lg text-gray-600 cursor-pointer"
            >
              {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile menu container */}
        {isMobileMenuOpen && (
          <div className="lg:hidden border-t border-gray-100 bg-white p-6 space-y-4 shadow-md absolute w-full left-0">
            <button onClick={() => scrollSection("catalog-section")} className="block w-full text-left py-2 font-semibold text-gray-700">Nos Produits</button>
            <button onClick={() => scrollSection("case-studies")} className="block w-full text-left py-2 font-semibold text-gray-700">Nos Réalisations</button>
            <button onClick={() => scrollSection("ai-chat-section")} className="block w-full text-left py-2 font-semibold text-gray-700 text-amber-600">Calculateur IA</button>
            <button onClick={() => scrollSection("quote-cart-section")} className="block w-full text-left py-2 font-semibold text-gray-700 flex justify-between">
              <span>Mon Devis</span>
              {cart.length > 0 && (
                <span className="bg-blue-600 text-white text-xs px-2 py-0.5 rounded-full">{cart.length}</span>
              )}
            </button>
            <button onClick={() => scrollSection("faq-section")} className="block w-full text-left py-2 font-semibold text-gray-700">FAQ</button>
            <button onClick={() => scrollSection("contact-section")} className="block w-full text-left py-2 font-semibold text-gray-700">Contact</button>
          </div>
        )}
      </header>

      {/* Main Container */}
      <main className="flex-1 space-y-20">

        {/* CRM Dashboard Panel (Top-level full-width overlay if toggled) */}
        {showAdmin && (
          <section className="max-w-7xl mx-auto px-6 pt-6">
            <AdminCRM
              onQuoteCountChanged={updateQuoteCountBadge}
              onClose={() => setShowAdmin(false)}
            />
          </section>
        )}

        {/* Hero Section */}
        <section className="relative overflow-hidden bg-white py-16 lg:py-24" id="hero-top">
          {/* Subtle grid background */}
          <div className="absolute inset-0 bg-[radial-gradient(#3b82f6_1px,transparent_1px)] [background-size:16px_16px] opacity-15"></div>
          <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-blue-100/40 rounded-full blur-3xl -z-10"></div>

          <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
            
            {/* Left text column */}
            <div className="lg:col-span-7 space-y-6">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-700 bg-blue-50 px-3 py-1.5 rounded-full uppercase tracking-wider">
                <ShieldCheck size={14} className="fill-blue-100" />
                <span>N°1 des Matériaux de Construction en Tunisie</span>
              </span>
              
              <h2 className="text-3xl md:text-5xl font-black text-slate-900 leading-tight tracking-tight">
                Votre Partenaire de Confiance pour tous vos <span className="text-blue-700">Travaux & Finitions</span>
              </h2>

              <p className="text-base text-gray-600 leading-relaxed max-w-xl">
                Depuis plus de 40 ans, le Comptoir Hammami distribue les plus grandes marques de sanitaire, carrelage d'importation, chauffage central, gros œuvre et quincaillerie. Estimez vos besoins et recevez votre devis personnalisé sous 2 heures.
              </p>

              {/* Action Buttons */}
              <div className="flex flex-wrap gap-4 pt-2">
                <button
                  onClick={() => scrollSection("quote-cart-section")}
                  className="bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold px-7 py-4 rounded-xl shadow-md shadow-blue-500/10 cursor-pointer transition-all flex items-center gap-2"
                >
                  <FileText size={16} />
                  <span>Demander un Devis Gratuit</span>
                </button>
                <button
                  onClick={() => scrollSection("catalog-section")}
                  className="bg-slate-50 hover:bg-slate-100 text-slate-800 border border-gray-200 text-sm font-bold px-7 py-4 rounded-xl cursor-pointer transition-colors"
                >
                  Voir nos Produits
                </button>
              </div>

              {/* Trust badges */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-6 border-t border-gray-100">
                <div className="space-y-0.5">
                  <p className="text-xl font-extrabold text-slate-900 font-mono">40+ Ans</p>
                  <p className="text-[10px] text-gray-400 uppercase tracking-wider font-semibold">D'expérience terrain</p>
                </div>
                <div className="space-y-0.5">
                  <p className="text-xl font-extrabold text-slate-900 font-mono">2h Max</p>
                  <p className="text-[10px] text-gray-400 uppercase tracking-wider font-semibold">Chiffrage garanti</p>
                </div>
                <div className="space-y-0.5">
                  <p className="text-xl font-extrabold text-slate-900 font-mono">24h / 48h</p>
                  <p className="text-[10px] text-gray-400 uppercase tracking-wider font-semibold">Livraison Tunisie</p>
                </div>
                <div className="space-y-0.5">
                  <p className="text-xl font-extrabold text-slate-900 font-mono">100% Officiel</p>
                  <p className="text-[10px] text-gray-400 uppercase tracking-wider font-semibold">Garanties constructeurs</p>
                </div>
              </div>
            </div>

            {/* Right illustration/interactive image column */}
            <div className="lg:col-span-5 relative">
              <div className="bg-slate-100 rounded-2xl overflow-hidden aspect-4/3 shadow-xl border border-gray-200">
                <img
                  src="https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=800&q=80"
                  alt="Showroom Comptoir Hammami"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              {/* Overlay card for conversion */}
              <div className="absolute -bottom-6 -left-6 bg-white p-4.5 rounded-xl shadow-lg border border-gray-100 flex items-center gap-3.5 max-w-xs">
                <div className="p-2.5 bg-emerald-50 text-emerald-600 rounded-lg">
                  <UserCheck size={20} />
                </div>
                <div>
                  <p className="text-xs font-bold text-gray-900">Commercial Dédié</p>
                  <p className="text-[10px] text-gray-500 mt-0.5">Étude personnalisée de vos plans de maison ou de vos chantiers.</p>
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* Brand Partners Showcase */}
        <section className="bg-slate-100/50 py-10 border-y border-gray-100">
          <div className="max-w-7xl mx-auto px-6">
            <p className="text-center text-[11px] uppercase tracking-wider font-bold text-gray-400 mb-6">
              Distributeur Officiel des Plus Grandes Marques Internationales & Locales
            </p>
            <div className="flex flex-wrap justify-center items-center gap-x-12 gap-y-6 opacity-60">
              <span className="font-mono font-black text-gray-500 tracking-wider text-sm md:text-base">GROHE</span>
              <span className="font-mono font-black text-gray-500 tracking-wider text-sm md:text-base">RAK CERAMICS</span>
              <span className="font-mono font-black text-gray-500 tracking-wider text-sm md:text-base">SOMOCER</span>
              <span className="font-mono font-black text-gray-500 tracking-wider text-sm md:text-base">CHAPPEE</span>
              <span className="font-mono font-black text-gray-500 tracking-wider text-sm md:text-base">CARTHAGE CEMENT</span>
              <span className="font-mono font-black text-gray-500 tracking-wider text-sm md:text-base">SIKA TUNISIE</span>
            </div>
          </div>
        </section>

        {/* Main Product Catalog Section */}
        <section className="max-w-7xl mx-auto px-6 space-y-10" id="catalog-section">
          
          {/* Section title */}
          <div className="flex flex-wrap items-end justify-between gap-4 pb-6 border-b border-gray-100">
            <div className="space-y-1">
              <span className="text-xs font-mono font-bold text-blue-600 uppercase tracking-widest">Le Catalogue</span>
              <h3 className="text-2xl font-extrabold text-slate-900 tracking-tight">Explorez nos Matériaux & Équipements</h3>
            </div>
            
            {/* Search input bar */}
            <div className="relative w-full max-w-xs shrink-0">
              <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Rechercher un produit, une marque..."
                className="w-full pl-10 pr-4 py-2 bg-white border border-gray-200 focus:border-blue-500 focus:outline-hidden rounded-xl text-xs transition-colors"
              />
            </div>
          </div>

          {/* Category tabs filters */}
          <div className="flex flex-wrap gap-1.5 border-b border-gray-100 pb-3">
            {[
              { id: "tous", label: "Tous", icon: <Layers size={13} /> },
              { id: "sanitaire", label: "Sanitaire & Robinetterie" },
              { id: "carrelage", label: "Carrelage & Parquet" },
              { id: "materiaux", label: "Gros Œuvre & Matériaux" },
              { id: "plomberie_chauffage", label: "Chauffage & Plomberie" },
              { id: "quincaillerie", label: "Quincaillerie & Outillage" }
            ].map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-4 py-2.5 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 border ${
                  activeCategory === cat.id
                    ? "bg-blue-600 text-white border-blue-600 shadow-sm shadow-blue-500/10"
                    : "bg-white text-gray-600 border-gray-200 hover:bg-slate-50"
                }`}
              >
                {cat.icon}
                <span>{cat.label}</span>
              </button>
            ))}
          </div>

          {/* Products Grid */}
          {filteredProducts.length === 0 ? (
            <div className="text-center py-20 text-gray-500 space-y-3 bg-white rounded-xl border border-gray-100 shadow-2xs">
              <Filter size={28} className="mx-auto text-gray-300" />
              <div>
                <p className="font-bold text-gray-800">Aucun produit ne correspond à vos critères</p>
                <p className="text-xs text-gray-400 mt-1">Essayez de modifier votre recherche ou changez de catégorie.</p>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts.map((product) => (
                <div
                  key={product.id}
                  className="bg-white rounded-xl border border-gray-100 shadow-2xs hover:shadow-md transition-shadow overflow-hidden flex flex-col justify-between"
                  id={`product-card-${product.id}`}
                >
                  {/* Product Header / Image */}
                  <div className="relative">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-48 object-cover"
                      referrerPolicy="no-referrer"
                    />
                    {/* Floating Brand and Stock Badges */}
                    <div className="absolute top-3 left-3 flex flex-col gap-1.5 items-start">
                      <span className="bg-slate-900/80 backdrop-blur-xs text-white text-[9px] font-mono font-bold tracking-wider px-2.5 py-1 rounded-md uppercase">
                        {product.brand}
                      </span>
                      <span className={`text-[9px] font-bold px-2 py-0.5 rounded-md ${
                        product.stockStatus === "En Stock"
                          ? "bg-emerald-500/90 text-white"
                          : product.stockStatus === "Stock Limité"
                          ? "bg-amber-500/90 text-white"
                          : "bg-slate-700/90 text-white"
                      }`}>
                        {product.stockStatus}
                      </span>
                    </div>
                  </div>

                  {/* Body Info */}
                  <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-2">
                      <h4 className="font-bold text-base text-slate-900 leading-snug">{product.name}</h4>
                      <p className="text-xs text-gray-500 line-clamp-3 leading-relaxed">{product.description}</p>
                      
                      {/* Features */}
                      <ul className="text-[11px] text-gray-600 space-y-1 pt-1">
                        {product.features.slice(0, 3).map((f, idx) => (
                          <li key={idx} className="flex items-start gap-1">
                            <span className="text-blue-500 mt-0.5">•</span>
                            <span>{f}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Specs & Pricing */}
                    <div className="pt-3 border-t border-gray-50 flex items-center justify-between">
                      <div>
                        <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider block">Prix indicatif</span>
                        <div className="flex items-baseline gap-1">
                          <span className="text-lg font-black text-slate-900">{product.price.toLocaleString()} DT</span>
                          <span className="text-[10px] text-gray-500">/ {product.unit}</span>
                        </div>
                      </div>

                      {/* Add to Cart button */}
                      <button
                        onClick={() => handleAddProductToCart(product)}
                        className="bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold px-4 py-2.5 rounded-lg shadow-sm shadow-blue-500/5 transition-colors cursor-pointer flex items-center gap-1.5"
                      >
                        <Plus size={14} />
                        <span>Ajouter au Devis</span>
                      </button>
                    </div>
                  </div>

                </div>
              ))}
            </div>
          )}

        </section>

        {/* Before / After Renovation Slider Section */}
        <section className="bg-slate-100/40 py-16 border-y border-gray-100" id="case-studies">
          <div className="max-w-7xl mx-auto px-6 space-y-12">
            
            <div className="text-center space-y-2">
              <span className="text-xs font-mono font-bold text-blue-600 uppercase tracking-widest">Preuve de Qualité</span>
              <h3 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight">Nos Matériaux en Situation Réelle</h3>
              <p className="text-xs text-gray-500 max-w-md mx-auto">
                Parcourez nos cas d'études réels en Tunisie. Glissez le curseur pour voir l'impact de nos sanitaires, carrelages et finitions.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {PORTFOLIO_ITEMS.map((item) => (
                <BeforeAfter
                  key={item.id}
                  title={item.title}
                  beforeImage={item.beforeImage}
                  afterImage={item.afterImage}
                  location={item.location}
                  duration={item.duration}
                  review={item.clientReview}
                />
              ))}
            </div>

          </div>
        </section>

        {/* AI Conseiller Chat Section */}
        <section className="max-w-7xl mx-auto px-6 space-y-8" id="ai-chat-section">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left promo text */}
            <div className="lg:col-span-4 space-y-5">
              <div className="p-2 bg-blue-50 text-blue-600 rounded-lg inline-block">
                <Sparkles size={24} className="fill-blue-100" />
              </div>
              
              <div className="space-y-2">
                <span className="text-xs font-mono font-bold text-blue-600 uppercase tracking-widest block">Nouveauté IA</span>
                <h3 className="text-2xl font-black text-slate-900 tracking-tight leading-snug">Calculez vos Matériaux Sans vous Tromper !</h3>
              </div>

              <p className="text-xs text-gray-600 leading-relaxed">
                Le calcul des matières premières de construction (sacs de ciment, nombre exact de dalles de carrelage en incluant les pertes, dimensionnement des radiateurs en aluminium) peut s'avérer complexe.
              </p>

              <div className="bg-white p-4 rounded-xl border border-gray-100 space-y-3 shadow-2xs">
                <p className="text-[11px] font-bold text-blue-900">💡 Exemple de questions à poser :</p>
                <div className="space-y-1.5 text-xs text-gray-500 font-medium">
                  <p>• "Combien de m² de carrelage pour un salon de 5m sur 4m ?"</p>
                  <p>• "Quel dosage de ciment pour une chape de garage ?"</p>
                  <p>• "Chaudière gaz de ville : 24kW ou 28kW ?"</p>
                </div>
              </div>

              <p className="text-[10px] text-gray-400">
                * Notre IA s'appuie sur les fiches techniques des marques distribuées (RAK, Sika, Chappée, Somocer) pour vous donner des réponses optimales.
              </p>
            </div>

            {/* Right integrated chat panel */}
            <div className="lg:col-span-8">
              <AIAdvisor
                onAddProductToCart={handleAddProductToCart}
                products={PRODUCTS}
              />
            </div>

          </div>
        </section>

        {/* Devis Cart & Submission Form */}
        <section className="bg-slate-50 py-16 border-t border-gray-100" id="quote-cart-section">
          <div className="max-w-7xl mx-auto px-6 space-y-10">
            
            <div className="text-center space-y-2">
              <span className="text-xs font-mono font-bold text-blue-600 uppercase tracking-widest">Étape Finale</span>
              <h3 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight">Estimez votre Devis en Ligne</h3>
              <p className="text-xs text-gray-500 max-w-md mx-auto">
                Vérifiez vos quantités de matériaux ci-dessous, renseignez vos coordonnées de contact et recevez notre proposition de chiffrage par Email & WhatsApp.
              </p>
            </div>

            <QuoteCart
              cartItems={cart}
              onUpdateQuantity={handleUpdateCartQuantity}
              onRemoveItem={handleRemoveCartItem}
              onClearCart={handleClearCart}
              onSubmitSuccess={updateQuoteCountBadge}
            />

          </div>
        </section>

        {/* SEO Blog & Building Guides Section */}
        <section className="max-w-7xl mx-auto px-6 space-y-10" id="blog-section">
          
          <div className="text-center space-y-2">
            <span className="text-xs font-mono font-bold text-blue-600 uppercase tracking-widest">Le Guide Bâtiment</span>
            <h3 className="text-2xl font-extrabold text-slate-900 tracking-tight">Conseils d'Ingénieurs & Guides Pratiques</h3>
            <p className="text-xs text-gray-500 max-w-md mx-auto">
              Optimisez vos choix de matériaux et apprenez les bonnes pratiques de mise en œuvre avec nos dossiers techniques.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {BLOG_POSTS.map((post) => (
              <div key={post.id} className="bg-white rounded-xl border border-gray-100 shadow-2xs overflow-hidden flex flex-col md:flex-row h-full">
                <div className="md:w-2/5 shrink-0 relative">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-48 md:h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div className="space-y-3">
                    <div className="flex items-center gap-2 text-[10px] text-gray-400 font-mono font-bold uppercase">
                      <BookOpen size={11} className="text-blue-500" />
                      <span>{post.category}</span>
                    </div>
                    <h4 className="font-bold text-sm text-gray-900 hover:text-blue-600 transition-colors cursor-pointer leading-snug">
                      {post.title}
                    </h4>
                    <p className="text-xs text-gray-500 line-clamp-3 leading-relaxed">
                      {post.summary}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-gray-50 flex justify-between items-center text-[10px] text-gray-400">
                    <span className="font-bold">{post.author}</span>
                    <span className="flex items-center gap-1 font-semibold">
                      <Calendar size={11} />
                      <span>{post.date}</span>
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </section>

        {/* FAQs Accordion Section */}
        <section className="bg-slate-100/30 py-16 border-y border-gray-100" id="faq-section">
          <div className="max-w-3xl mx-auto px-6 space-y-10">
            
            <div className="text-center space-y-2">
              <span className="text-xs font-mono font-bold text-blue-600 uppercase tracking-widest">Une Question ?</span>
              <h3 className="text-2xl font-extrabold text-slate-900 tracking-tight">Foire Aux Questions</h3>
              <p className="text-xs text-gray-500">
                Toutes les réponses de notre service logistique et de nos techniciens de vente.
              </p>
            </div>

            <div className="space-y-3">
              {FAQS.map((faq, idx) => {
                const isOpen = activeFaqIndex === idx;
                return (
                  <div
                    key={idx}
                    className="bg-white rounded-xl border border-gray-100 overflow-hidden shadow-2xs"
                    id={`faq-item-${idx}`}
                  >
                    <button
                      onClick={() => setActiveFaqIndex(isOpen ? null : idx)}
                      className="w-full text-left p-5 flex items-center justify-between font-bold text-sm text-slate-900 transition-colors hover:bg-slate-50 cursor-pointer gap-4"
                    >
                      <span>{faq.question}</span>
                      <ChevronRight
                        size={16}
                        className={`text-gray-400 transition-transform ${isOpen ? "rotate-90 text-blue-600" : ""}`}
                      />
                    </button>
                    
                    {isOpen && (
                      <div className="p-5 pt-0 border-t border-gray-50/50 text-xs text-gray-600 leading-relaxed bg-slate-50/40">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

          </div>
        </section>

        {/* Showrooms & Contact Info */}
        <section className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12" id="contact-section">
          
          {/* Left contact info */}
          <div className="lg:col-span-5 space-y-6">
            <span className="text-xs font-mono font-bold text-blue-600 uppercase tracking-widest block">Nos Showrooms</span>
            <h3 className="text-2xl font-black text-slate-900 tracking-tight">Rencontrez nos Équipes Physiquement</h3>
            <p className="text-xs text-gray-600 leading-relaxed">
              Vous préférez toucher les matériaux et voir la brillance de nos faïences ? Nos conseillers de vente vous accueillent du lundi au samedi dans nos showrooms.
            </p>

            <div className="space-y-4">
              {/* Showroom Tunis */}
              <div className="bg-white p-4.5 rounded-xl border border-gray-100 flex items-start gap-3.5 shadow-2xs">
                <div className="p-2.5 bg-blue-50 text-blue-600 rounded-lg">
                  <MapPin size={18} />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-gray-900">Showroom Tunis - Soukra</h4>
                  <p className="text-xs text-gray-500 mt-0.5">Avenue de l'Union du Maghreb Arabe, La Soukra</p>
                  <p className="text-[10px] text-gray-400 font-mono mt-1">Tél: 70 123 456 • Parcs d'enlèvements gros œuvre</p>
                </div>
              </div>

              {/* Showroom Sfax */}
              <div className="bg-white p-4.5 rounded-xl border border-gray-100 flex items-start gap-3.5 shadow-2xs">
                <div className="p-2.5 bg-blue-50 text-blue-600 rounded-lg">
                  <MapPin size={18} />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-gray-900">Showroom Sfax - Route de Gabès</h4>
                  <p className="text-xs text-gray-500 mt-0.5">Route de Gabès Km 3, Sfax</p>
                  <p className="text-[10px] text-gray-400 font-mono mt-1">Tél: 74 900 123 • Parcs d'enlèvements gros œuvre</p>
                </div>
              </div>

              {/* Showroom Sousse */}
              <div className="bg-white p-4.5 rounded-xl border border-gray-100 flex items-start gap-3.5 shadow-2xs">
                <div className="p-2.5 bg-blue-50 text-blue-600 rounded-lg">
                  <MapPin size={18} />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-gray-900">Showroom Sousse - Akouda</h4>
                  <p className="text-xs text-gray-500 mt-0.5">Zone Industrielle Akouda, Sousse</p>
                  <p className="text-[10px] text-gray-400 font-mono mt-1">Tél: 73 880 400 • Parcs d'enlèvements gros œuvre</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right quick connection */}
          <div className="lg:col-span-7 bg-white rounded-xl border border-gray-100 shadow-sm p-8 flex flex-col justify-between">
            <div className="space-y-4">
              <h4 className="text-lg font-bold text-slate-950">Discutons de vos Projets</h4>
              <p className="text-xs text-gray-500 leading-relaxed">
                Notre équipe commerciale est disponible en direct. Cliquez ci-dessous pour lancer une discussion instantanée WhatsApp avec un conseiller ou appelez notre ligne directe de chiffrage.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
                {/* WhatsApp call to action */}
                <a
                  href="https://wa.me/21670123456"
                  target="_blank"
                  rel="noreferrer"
                  className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold p-4 rounded-xl shadow-xs transition-colors cursor-pointer flex items-center justify-center gap-2.5 text-xs text-center"
                >
                  <MessageSquare size={16} />
                  <span>Contacter par WhatsApp</span>
                </a>

                {/* Direct Call to action */}
                <a
                  href="tel:+21670123456"
                  className="bg-blue-600 hover:bg-blue-700 text-white font-bold p-4 rounded-xl shadow-xs transition-colors cursor-pointer flex items-center justify-center gap-2.5 text-xs text-center"
                >
                  <Phone size={16} />
                  <span>Appeler Directement</span>
                </a>
              </div>
            </div>

            <div className="border-t border-gray-100 pt-6 mt-8 space-y-3">
              <div className="flex items-center gap-2.5 text-xs text-gray-500">
                <ShieldCheck size={14} className="text-blue-600" />
                <span>Tous nos conseillers commerciaux sont formés aux calculs de structures et de chauffage.</span>
              </div>
            </div>
          </div>

        </section>

      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-white mt-24 py-12 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8 pb-8 border-b border-slate-800 text-xs">
          
          <div className="space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center font-bold text-sm text-white">H</div>
              <span className="font-extrabold text-sm tracking-tight">Comptoir Hammami</span>
            </div>
            <p className="text-slate-400 leading-relaxed">
              Le leader incontournable en Tunisie de la vente en gros et au détail de matériaux de construction, plomberie, sanitaire, chauffage et quincaillerie.
            </p>
          </div>

          <div className="space-y-3">
            <h5 className="font-bold text-slate-200">Nos Showrooms en Tunisie</h5>
            <ul className="space-y-2 text-slate-400">
              <li>• Showroom Tunis - Soukra : (+216) 70 123 456</li>
              <li>• Showroom Sfax - Rte de Gabès : (+216) 74 900 123</li>
              <li>• Showroom Sousse - Akouda : (+216) 73 880 400</li>
            </ul>
          </div>

          <div className="space-y-3">
            <h5 className="font-bold text-slate-200">Garanties & Confiance</h5>
            <p className="text-slate-400 leading-relaxed">
              Tous nos produits proviennent directement des usines partenaires officiels (RAK Ceramics, Somocer, Grohe, Sika) et respectent les normes tunisiennes en vigueur.
            </p>
          </div>

        </div>

        <div className="max-w-7xl mx-auto px-6 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4 text-[10px] text-slate-500">
          <p>© 2026 Comptoir Hammami S.A. Tous droits réservés.</p>
          <div className="flex gap-4">
            <span className="hover:text-slate-400 cursor-pointer">Conditions Générales de Vente</span>
            <span className="hover:text-slate-400 cursor-pointer">Mentions Légales</span>
          </div>
        </div>
      </footer>

    </div>
  );
}
