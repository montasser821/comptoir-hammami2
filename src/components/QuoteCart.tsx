import React, { useState } from "react";
import { CartItem, Product } from "../types";
import { Trash2, Plus, Minus, Send, CheckCircle2, FileText, Landmark, User, ShieldCheck } from "lucide-react";

interface QuoteCartProps {
  cartItems: CartItem[];
  onUpdateQuantity: (productId: string, quantity: number) => void;
  onRemoveItem: (productId: string) => void;
  onClearCart: () => void;
  onSubmitSuccess: (quote: any) => void;
}

export default function QuoteCart({
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  onSubmitSuccess
}: QuoteCartProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [clientType, setClientType] = useState<"particulier" | "professionnel">("particulier");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [submittedRef, setSubmittedRef] = useState("");

  const totalAmount = cartItems.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !email.trim()) {
      alert("Veuillez remplir les champs obligatoires (Nom, Téléphone, Email).");
      return;
    }

    setIsSubmitting(true);

    // Simulate server-side processing delay for realistic UX
    await new Promise((resolve) => setTimeout(resolve, 1500));

    const reference = "CH-" + Math.floor(100000 + Math.random() * 900000);
    const newQuote = {
      id: "quote_" + Date.now(),
      reference,
      clientName: name,
      clientPhone: phone,
      clientEmail: email,
      clientType,
      comments: message,
      items: [...cartItems],
      totalAmount,
      status: "En attente",
      date: new Date().toLocaleDateString("fr-FR", {
        year: "numeric",
        month: "long",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit"
      })
    };

    // Save to localStorage for Admin panel synchronization
    const existingQuotesJson = localStorage.getItem("comptoir_hammami_quotes");
    const existingQuotes = existingQuotesJson ? JSON.parse(existingQuotesJson) : [];
    localStorage.setItem(
      "comptoir_hammami_quotes",
      JSON.stringify([newQuote, ...existingQuotes])
    );

    // Increment analytics counts
    const totalConversions = parseInt(localStorage.getItem("analytics_conversions") || "0", 10);
    localStorage.setItem("analytics_conversions", (totalConversions + 1).toString());

    setSubmittedRef(reference);
    setIsSubmitting(false);
    setIsSuccess(true);
    onSubmitSuccess(newQuote);

    // Clear form and cart after success
    setName("");
    setPhone("");
    setEmail("");
    setMessage("");
    onClearCart();
  };

  if (isSuccess) {
    return (
      <div className="bg-white rounded-xl border border-emerald-100 shadow-lg p-8 text-center space-y-5" id="quote-success-panel">
        <div className="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto border border-emerald-100 shadow-xs">
          <CheckCircle2 size={32} className="stroke-[2.5]" />
        </div>
        <div className="space-y-2">
          <h4 className="text-xl font-bold text-gray-900">Demande Envoyée avec Succès !</h4>
          <p className="text-sm text-gray-500 max-w-md mx-auto">
            Merci pour votre confiance. Votre demande de devis porte la référence{" "}
            <span className="font-mono font-bold text-blue-700 bg-blue-50 px-2 py-0.5 rounded-sm">{submittedRef}</span>.
          </p>
        </div>
        <div className="bg-slate-50 border border-slate-100 rounded-xl p-4 max-w-md mx-auto text-left space-y-1.5 text-xs text-gray-600 leading-relaxed">
          <p className="font-semibold text-gray-800">⏱️ Que se passe-t-il ensuite ?</p>
          <p>• Un ingénieur commercial Comptoir Hammami analyse vos quantités.</p>
          <p>• Nous vous contactons par téléphone sous **2 heures ouvrables** pour affiner l'offre.</p>
          <p>• Votre devis finalisé avec remises commerciales vous sera envoyé par Email & WhatsApp.</p>
        </div>
        <button
          onClick={() => setIsSuccess(false)}
          className="text-sm text-blue-600 hover:text-blue-800 font-semibold cursor-pointer underline underline-offset-4"
        >
          Créer une nouvelle estimation
        </button>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8" id="quote-cart-section">
      {/* List of items */}
      <div className="lg:col-span-7 bg-white rounded-xl border border-gray-100 shadow-xs p-6 space-y-6">
        <div className="flex justify-between items-center pb-4 border-b border-gray-50">
          <div className="flex items-center gap-2">
            <FileText className="text-blue-600" size={20} />
            <h4 className="font-bold text-gray-900 text-lg">Vos Matériaux Sélectionnés</h4>
          </div>
          {cartItems.length > 0 && (
            <button
              onClick={onClearCart}
              className="text-xs text-red-500 hover:text-red-700 font-semibold flex items-center gap-1 transition-colors cursor-pointer"
            >
              <Trash2 size={13} />
              <span>Vider le panier</span>
            </button>
          )}
        </div>

        {cartItems.length === 0 ? (
          <div className="text-center py-12 px-4 space-y-3">
            <div className="w-12 h-12 bg-slate-50 text-slate-400 rounded-full flex items-center justify-center mx-auto border border-gray-100">
              <FileText size={22} />
            </div>
            <div>
              <p className="font-bold text-gray-800">Votre panier de devis est vide</p>
              <p className="text-xs text-gray-500 mt-1 max-w-xs mx-auto">
                Explorez notre catalogue de produits ou discutez avec notre Conseiller IA pour ajouter des matériaux et estimer vos coûts de chantier.
              </p>
            </div>
          </div>
        ) : (
          <div className="divide-y divide-gray-50 max-h-[420px] overflow-y-auto pr-2 space-y-4">
            {cartItems.map((item) => (
              <div key={item.product.id} className="flex gap-4 pt-4 first:pt-0 items-center justify-between">
                <img
                  src={item.product.image}
                  alt={item.product.name}
                  className="w-16 h-16 object-cover rounded-lg border border-gray-100 shrink-0"
                  referrerPolicy="no-referrer"
                />
                <div className="flex-1 min-w-0">
                  <span className="text-[10px] font-semibold text-blue-600 uppercase font-mono tracking-wide bg-blue-50 px-2 py-0.5 rounded-full">
                    {item.product.brand}
                  </span>
                  <h5 className="font-bold text-sm text-gray-800 truncate mt-1">{item.product.name}</h5>
                  <p className="text-xs text-gray-500">
                    Tarif public estimé : <span className="font-semibold text-gray-700">{item.product.price} TND</span> / {item.product.unit}
                  </p>
                </div>

                {/* Counter and Trash */}
                <div className="flex items-center gap-4 shrink-0">
                  <div className="flex items-center border border-gray-200 rounded-lg overflow-hidden bg-slate-50">
                    <button
                      onClick={() => onUpdateQuantity(item.product.id, Math.max(1, item.quantity - 1))}
                      className="p-1.5 hover:bg-gray-100 text-gray-600 active:bg-gray-200 transition-colors cursor-pointer"
                    >
                      <Minus size={13} />
                    </button>
                    <span className="px-3 text-xs font-bold text-gray-800 min-w-8 text-center select-none">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => onUpdateQuantity(item.product.id, item.quantity + 1)}
                      className="p-1.5 hover:bg-gray-100 text-gray-600 active:bg-gray-200 transition-colors cursor-pointer"
                    >
                      <Plus size={13} />
                    </button>
                  </div>
                  <button
                    onClick={() => onRemoveItem(item.product.id)}
                    className="text-gray-400 hover:text-red-500 p-1.5 transition-colors cursor-pointer"
                    title="Retirer du panier"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {cartItems.length > 0 && (
          <div className="pt-4 border-t border-gray-50 space-y-3">
            <div className="flex justify-between text-xs text-gray-500">
              <span>Nombre d'articles uniques :</span>
              <span className="font-semibold text-gray-800">{cartItems.length}</span>
            </div>
            <div className="flex justify-between items-baseline pt-1">
              <span className="text-sm font-bold text-gray-800">Montant Indicatif Total :</span>
              <div className="text-right">
                <span className="text-2xl font-black text-blue-700">{totalAmount.toLocaleString()} DT</span>
                <p className="text-[10px] text-gray-400 font-mono mt-0.5">* Tarifs de gros dégressifs appliqués à l'étude</p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Streamlined high-conversion Form */}
      <div className="lg:col-span-5">
        <div className="bg-gradient-to-b from-slate-900 to-blue-950 text-white rounded-xl shadow-md p-6 border border-slate-800 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 rounded-full blur-2xl"></div>

          <div className="space-y-1 mb-6">
            <h4 className="text-lg font-bold tracking-tight">Finaliser ma Demande</h4>
            <p className="text-xs text-slate-400">Chiffrage officiel et gratuit sous 2h ouvrables.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Client Type selection */}
            <div className="grid grid-cols-2 gap-2 p-1 bg-slate-800/60 rounded-lg border border-slate-700/50">
              <button
                type="button"
                onClick={() => setClientType("particulier")}
                className={`py-2 text-xs font-bold rounded-md flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                  clientType === "particulier"
                    ? "bg-blue-600 text-white shadow-xs"
                    : "text-slate-400 hover:text-white hover:bg-slate-800/30"
                }`}
              >
                <User size={13} />
                <span>Particulier</span>
              </button>
              <button
                type="button"
                onClick={() => setClientType("professionnel")}
                className={`py-2 text-xs font-bold rounded-md flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                  clientType === "professionnel"
                    ? "bg-blue-600 text-white shadow-xs"
                    : "text-slate-400 hover:text-white hover:bg-slate-800/30"
                }`}
              >
                <Landmark size={13} />
                <span>Professionnel / BTP</span>
              </button>
            </div>

            {/* Form Inputs */}
            <div className="space-y-3">
              <div>
                <label className="block text-[11px] font-bold text-slate-300 uppercase tracking-wider mb-1">
                  Nom Complet <span className="text-blue-400">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="Ex: Hédi Ben Ali"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-4 py-2.5 bg-slate-800/60 border border-slate-700 text-white rounded-lg text-sm focus:outline-hidden focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 placeholder-slate-500"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-300 uppercase tracking-wider mb-1">
                  Numéro de Téléphone <span className="text-blue-400">*</span>
                </label>
                <input
                  type="tel"
                  required
                  placeholder="Ex: 98 123 456"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full px-4 py-2.5 bg-slate-800/60 border border-slate-700 text-white rounded-lg text-sm focus:outline-hidden focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 placeholder-slate-500"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-300 uppercase tracking-wider mb-1">
                  Adresse E-mail <span className="text-blue-400">*</span>
                </label>
                <input
                  type="email"
                  required
                  placeholder="Ex: client@email.tn"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-2.5 bg-slate-800/60 border border-slate-700 text-white rounded-lg text-sm focus:outline-hidden focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 placeholder-slate-500"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-300 uppercase tracking-wider mb-1">
                  Précisions sur votre chantier (Optionnel)
                </label>
                <textarea
                  rows={3}
                  placeholder="Ex: Chantier à Nabeul, besoin de livraison au 2ème étage, dimensions exactes..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full px-4 py-2.5 bg-slate-800/60 border border-slate-700 text-white rounded-lg text-sm focus:outline-hidden focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 placeholder-slate-500 resize-none"
                />
              </div>
            </div>

            <div className="pt-2">
              <button
                type="submit"
                disabled={isSubmitting || cartItems.length === 0}
                className="w-full bg-blue-600 hover:bg-blue-500 disabled:bg-slate-800 disabled:text-slate-500 text-white py-3.5 px-4 rounded-xl font-bold transition-all shadow-lg hover:shadow-blue-600/20 cursor-pointer flex items-center justify-center gap-2"
              >
                {isSubmitting ? (
                  <>
                    <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    <span>Envoi en cours...</span>
                  </>
                ) : (
                  <>
                    <Send size={15} />
                    <span>Envoyer ma Demande de Devis</span>
                  </>
                )}
              </button>
            </div>

            <div className="flex items-center gap-2 justify-center text-[10px] text-slate-400 mt-4 border-t border-slate-800 pt-4">
              <ShieldCheck size={12} className="text-emerald-400 shrink-0" />
              <span>Données sécurisées • Aucun paiement requis en ligne</span>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
