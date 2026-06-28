import { useState, useEffect } from "react";
import { QuoteRequest } from "../types";
import { TrendingUp, Users, DollarSign, RefreshCw, CheckCircle, Clock, Trash2, ShieldAlert, Check, ChevronDown, PlusCircle } from "lucide-react";

interface AdminCRMProps {
  onQuoteCountChanged: () => void;
  onClose: () => void;
}

export default function AdminCRM({ onQuoteCountChanged, onClose }: AdminCRMProps) {
  const [quotes, setQuotes] = useState<QuoteRequest[]>([]);
  const [activeTab, setActiveTab] = useState<"tous" | "En attente" | "Offre envoyée" | "Signé" | "Annulé">("tous");
  const [selectedQuote, setSelectedQuote] = useState<QuoteRequest | null>(null);
  const [statusMenuOpen, setStatusMenuOpen] = useState<string | null>(null);

  const loadQuotes = () => {
    const stored = localStorage.getItem("comptoir_hammami_quotes");
    if (stored) {
      setQuotes(JSON.parse(stored));
    } else {
      setQuotes([]);
    }
  };

  useEffect(() => {
    loadQuotes();
  }, []);

  // Sync quotes with localstorage when changes occur
  const updateQuotesInStorage = (newQuotes: QuoteRequest[]) => {
    localStorage.setItem("comptoir_hammami_quotes", JSON.stringify(newQuotes));
    setQuotes(newQuotes);
    onQuoteCountChanged();
  };

  // Change quote status
  const handleStatusChange = (quoteId: string, nextStatus: QuoteRequest["status"]) => {
    const updated = quotes.map((q) => {
      if (q.id === quoteId) {
        return { ...q, status: nextStatus };
      }
      return q;
    });
    updateQuotesInStorage(updated);
    if (selectedQuote && selectedQuote.id === quoteId) {
      setSelectedQuote({ ...selectedQuote, status: nextStatus });
    }
    setStatusMenuOpen(null);
  };

  // Delete quote
  const handleDeleteQuote = (quoteId: string) => {
    if (confirm("Voulez-vous vraiment supprimer cette demande de devis ? Cette action est irréversible.")) {
      const updated = quotes.filter((q) => q.id !== quoteId);
      updateQuotesInStorage(updated);
      if (selectedQuote && selectedQuote.id === quoteId) {
        setSelectedQuote(null);
      }
    }
  };

  // Seed mock leads for demonstration if CRM is empty
  const handleSeedMockLeads = () => {
    const mockQuotes: QuoteRequest[] = [
      {
        id: "mock-1",
        reference: "CH-389104",
        clientName: "Belhassen Sassi (SNDP)",
        clientPhone: "98 440 332",
        clientEmail: "b.sassi@sndp.com.tn",
        clientType: "professionnel",
        comments: "Besoin urgent de tarification grossiste pour chantier de rénovation de 12 appartements à El Menzah 9. Livraison par camion benne requise.",
        items: [
          {
            product: {
              id: "mat-1",
              name: "Ciment Gris Supérieur CEM I 42.5R - Carthage Cement",
              category: "materiaux",
              price: 13.8,
              unit: "Sac",
              description: "",
              image: "",
              features: [],
              specs: {},
              stockStatus: "En Stock",
              brand: "Carthage Cement"
            },
            quantity: 150
          },
          {
            product: {
              id: "car-1",
              name: "Grès Cérame émaillé poli Effet Marbre Blanc Carrara",
              category: "carrelage",
              price: 49.5,
              unit: "m²",
              description: "",
              image: "",
              features: [],
              specs: {},
              stockStatus: "En Stock",
              brand: "Porcelanosa Line"
            },
            quantity: 180
          }
        ],
        totalAmount: 10980,
        status: "Offre envoyée",
        date: "28 Juin 2026, 14:22"
      },
      {
        id: "mock-2",
        reference: "CH-942180",
        clientName: "Inès Ben Youssef",
        clientPhone: "55 120 401",
        clientEmail: "ines.by@gmail.com",
        clientType: "particulier",
        comments: "Chantier de villa à Hammamet Nord. Je souhaite équiper mes 3 salles de bain. Conseiller IA au top pour les dalles !",
        items: [
          {
            product: {
              id: "san-1",
              name: "Pack Cuvette Suspendue Premium - RAK Ceramics",
              category: "sanitaire",
              price: 849,
              unit: "Ensemble",
              description: "",
              image: "",
              features: [],
              specs: {},
              stockStatus: "En Stock",
              brand: "RAK Ceramics"
            },
            quantity: 3
          },
          {
            product: {
              id: "plu-1",
              name: "Chaudière Murale à Condensation 24kW - Chappée",
              category: "plomberie_chauffage",
              price: 3450,
              unit: "Pièce",
              description: "",
              image: "",
              features: [],
              specs: {},
              stockStatus: "En Stock",
              brand: "Chappée"
            },
            quantity: 1
          }
        ],
        totalAmount: 5997,
        status: "En attente",
        date: "28 Juin 2026, 11:05"
      },
      {
        id: "mock-3",
        reference: "CH-109405",
        clientName: "Firas Laribi (Carreleur)",
        clientPhone: "22 900 887",
        clientEmail: "laribi.firas@outlook.com",
        clientType: "professionnel",
        comments: "Cherche prix revendeur sur l'outillage Dewalt et disques diamant pour de gros chantiers à Sousse.",
        items: [
          {
            product: {
              id: "qui-1",
              name: "Perceuse Visseuse à Percussion Brushless 18V - DeWalt",
              category: "quincaillerie",
              price: 649,
              unit: "Kit",
              description: "",
              image: "",
              features: [],
              specs: {},
              stockStatus: "En Stock",
              brand: "DeWalt"
            },
            quantity: 2
          }
        ],
        totalAmount: 1298,
        status: "Signé",
        date: "27 Juin 2026, 09:14"
      }
    ];

    const current = [...mockQuotes, ...quotes];
    updateQuotesInStorage(current);
  };

  const filteredQuotes = activeTab === "tous"
    ? quotes
    : quotes.filter((q) => q.status === activeTab);

  // Statistics calculations
  const totalInquiries = quotes.length;
  const totalPipeline = quotes.reduce((sum, q) => sum + q.totalAmount, 0);
  const pendingCount = quotes.filter((q) => q.status === "En attente").length;
  const signedCount = quotes.filter((q) => q.status === "Signé").length;
  const signedRevenue = quotes.filter((q) => q.status === "Signé").reduce((sum, q) => sum + q.totalAmount, 0);

  // Conversion rate (simulated with standard page views multiplier)
  const simulatedPageViews = 1540 + quotes.length * 15;
  const conversionRate = totalInquiries > 0
    ? ((totalInquiries / simulatedPageViews) * 100).toFixed(1)
    : "0.0";

  return (
    <div className="bg-slate-900 text-white rounded-2xl border border-slate-800 shadow-2xl p-6 space-y-8" id="crm-dashboard">
      {/* Header Panel */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-1.5 bg-blue-500/10 text-blue-400 rounded-lg border border-blue-500/20 text-xs font-mono uppercase tracking-wider font-semibold">
              Espace Administrateur
            </span>
            <span className="text-xs bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2 py-0.5 rounded-full font-medium flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span> Live CRM Sync
            </span>
          </div>
          <h3 className="text-xl font-bold tracking-tight mt-1.5">Tableau de Bord des Prospects - Comptoir Hammami</h3>
          <p className="text-xs text-slate-400">Suivi des demandes de devis, taux de conversion et pipeline commercial.</p>
        </div>
        <div className="flex items-center gap-2">
          {quotes.length === 0 && (
            <button
              onClick={handleSeedMockLeads}
              className="bg-blue-600/20 text-blue-300 hover:bg-blue-600/30 border border-blue-500/30 text-xs font-semibold px-4 py-2 rounded-lg cursor-pointer transition-colors flex items-center gap-1.5"
            >
              <PlusCircle size={14} />
              <span>Simuler des prospects</span>
            </button>
          )}
          <button
            onClick={onClose}
            className="text-xs bg-slate-800 hover:bg-slate-700 text-slate-300 px-4 py-2 rounded-lg transition-colors cursor-pointer border border-slate-700 font-semibold"
          >
            Fermer le CRM
          </button>
        </div>
      </div>

      {/* Metric Cards Bento Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Metric 1 */}
        <div className="bg-slate-800/40 rounded-xl border border-slate-800 p-5 space-y-1.5">
          <div className="flex items-center justify-between">
            <span className="text-xs text-slate-400 font-semibold uppercase tracking-wider">Prospects Totaux</span>
            <Users size={18} className="text-blue-400" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-black font-mono">{totalInquiries}</span>
            <span className="text-[10px] text-emerald-400 font-mono font-medium">+100% conversion</span>
          </div>
          <p className="text-[10px] text-slate-500">Demandes de devis générées</p>
        </div>

        {/* Metric 2 */}
        <div className="bg-slate-800/40 rounded-xl border border-slate-800 p-5 space-y-1.5">
          <div className="flex items-center justify-between">
            <span className="text-xs text-slate-400 font-semibold uppercase tracking-wider">Pipeline Total</span>
            <DollarSign size={18} className="text-amber-400" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-black font-mono text-amber-300">{totalPipeline.toLocaleString()} DT</span>
          </div>
          <p className="text-[10px] text-slate-500">Valeur totale estimée du panier</p>
        </div>

        {/* Metric 3 */}
        <div className="bg-slate-800/40 rounded-xl border border-slate-800 p-5 space-y-1.5">
          <div className="flex items-center justify-between">
            <span className="text-xs text-slate-400 font-semibold uppercase tracking-wider">Taux de Conversion</span>
            <TrendingUp size={18} className="text-emerald-400" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-black font-mono text-emerald-400">{conversionRate}%</span>
            <span className="text-[10px] text-slate-400 font-mono">({simulatedPageViews} visites)</span>
          </div>
          <p className="text-[10px] text-slate-500">Visites converties en devis</p>
        </div>

        {/* Metric 4 */}
        <div className="bg-slate-800/40 rounded-xl border border-slate-800 p-5 space-y-1.5">
          <div className="flex items-center justify-between">
            <span className="text-xs text-slate-400 font-semibold uppercase tracking-wider">Ventes Signées</span>
            <CheckCircle size={18} className="text-purple-400" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-black font-mono text-purple-300">{signedRevenue.toLocaleString()} DT</span>
            <span className="text-[10px] text-purple-400 font-mono">({signedCount} signés)</span>
          </div>
          <p className="text-[10px] text-slate-500">Devis officiellement acceptés</p>
        </div>
      </div>

      {/* Main Table & Details Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left column: Leads list */}
        <div className="lg:col-span-8 space-y-4">
          {/* Status Tabs */}
          <div className="flex flex-wrap border-b border-slate-800 gap-1 pb-1">
            {(["tous", "En attente", "Offre envoyée", "Signé", "Annulé"] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg capitalize transition-colors cursor-pointer ${
                  activeTab === tab
                    ? "bg-blue-600 text-white shadow-sm"
                    : "text-slate-400 hover:text-white hover:bg-slate-800"
                }`}
              >
                {tab === "tous" ? "Tous" : tab}{" "}
                <span className="font-mono text-[10px] ml-1 px-1.5 py-0.5 bg-slate-950/60 rounded-full text-slate-400">
                  {tab === "tous"
                    ? quotes.length
                    : quotes.filter((q) => q.status === tab).length}
                </span>
              </button>
            ))}
          </div>

          {/* Table Container */}
          <div className="bg-slate-800/20 rounded-xl border border-slate-800/80 overflow-hidden">
            {filteredQuotes.length === 0 ? (
              <div className="text-center py-12 text-slate-500 space-y-3">
                <ShieldAlert size={28} className="mx-auto text-slate-600" />
                <div className="text-xs">
                  <p className="font-bold">Aucun prospect disponible</p>
                  <p className="mt-1">Soumettez une demande de devis sur le site pour la voir s'afficher en temps réel.</p>
                </div>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="bg-slate-800/50 text-slate-400 uppercase tracking-wider font-bold border-b border-slate-800">
                      <th className="px-4 py-3">Réf / Date</th>
                      <th className="px-4 py-3">Client</th>
                      <th className="px-4 py-3">Type</th>
                      <th className="px-4 py-3">Matériaux</th>
                      <th className="px-4 py-3 text-right">Montant</th>
                      <th className="px-4 py-3 text-center">Statut</th>
                      <th className="px-4 py-3"></th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800">
                    {filteredQuotes.map((q) => (
                      <tr
                        key={q.id}
                        onClick={() => setSelectedQuote(q)}
                        className={`hover:bg-slate-800/40 cursor-pointer transition-colors ${
                          selectedQuote?.id === q.id ? "bg-slate-800/60" : ""
                        }`}
                      >
                        <td className="px-4 py-3.5 space-y-1">
                          <span className="font-mono font-bold text-blue-400">{q.reference}</span>
                          <p className="text-[10px] text-slate-500">{q.date.split(",")[0]}</p>
                        </td>
                        <td className="px-4 py-3.5 font-bold text-slate-200">
                          {q.clientName}
                          <p className="text-[10px] text-slate-500 font-mono mt-0.5">{q.clientPhone}</p>
                        </td>
                        <td className="px-4 py-3.5 capitalize">
                          <span className={`px-2 py-0.5 rounded-sm text-[10px] font-semibold ${
                            q.clientType === "professionnel"
                              ? "bg-teal-500/10 text-teal-400 border border-teal-500/10"
                              : "bg-slate-700/40 text-slate-300"
                          }`}>
                            {q.clientType}
                          </span>
                        </td>
                        <td className="px-4 py-3.5 text-slate-300">
                          {q.items.length} article(s)
                          <p className="text-[10px] text-slate-500 truncate max-w-[150px]">
                            {q.items.map((i) => i.product.name.split("-")[0].trim()).join(", ")}
                          </p>
                        </td>
                        <td className="px-4 py-3.5 text-right font-black font-mono text-amber-300">
                          {q.totalAmount.toLocaleString()} DT
                        </td>
                        <td className="px-4 py-3.5 text-center">
                          <span className={`px-2 py-1 rounded-md text-[10px] font-bold border ${
                            q.status === "En attente"
                              ? "bg-amber-500/10 text-amber-400 border-amber-500/20"
                              : q.status === "Offre envoyée"
                              ? "bg-blue-500/10 text-blue-400 border-blue-500/20"
                              : q.status === "Signé"
                              ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20"
                              : "bg-red-500/10 text-red-400 border-red-500/20"
                          }`}>
                            {q.status}
                          </span>
                        </td>
                        <td className="px-4 py-3.5 text-right">
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              handleDeleteQuote(q.id);
                            }}
                            className="text-slate-500 hover:text-red-400 p-1 transition-colors cursor-pointer"
                            title="Supprimer"
                          >
                            <Trash2 size={13} />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>

        {/* Right column: Lead Detail Card */}
        <div className="lg:col-span-4 bg-slate-800/30 rounded-xl border border-slate-800 p-5 space-y-6">
          <div className="pb-4 border-b border-slate-800">
            <h4 className="font-bold text-sm tracking-wide text-slate-200">Détails de la Demande</h4>
            <p className="text-[10px] text-slate-500 mt-0.5">Sélectionnez une ligne pour étudier le chiffrage.</p>
          </div>

          {!selectedQuote ? (
            <div className="text-center py-12 text-slate-600 font-mono text-[11px] space-y-2">
              <Clock size={20} className="mx-auto text-slate-700" />
              <p>Aucun prospect sélectionné.</p>
            </div>
          ) : (
            <div className="space-y-5 text-xs">
              {/* Header Info */}
              <div className="flex items-center justify-between">
                <div>
                  <span className="font-mono font-bold text-sm text-blue-400">{selectedQuote.reference}</span>
                  <p className="text-[10px] text-slate-400 mt-0.5">{selectedQuote.date}</p>
                </div>

                {/* Status Dropdown Trigger */}
                <div className="relative">
                  <button
                    onClick={() => setStatusMenuOpen(statusMenuOpen === selectedQuote.id ? null : selectedQuote.id)}
                    className="bg-slate-800 hover:bg-slate-700 border border-slate-700 px-3 py-1.5 rounded-lg flex items-center gap-1 cursor-pointer font-bold text-[10px] text-slate-300"
                  >
                    <span>Actions</span>
                    <ChevronDown size={11} />
                  </button>

                  {statusMenuOpen === selectedQuote.id && (
                    <div className="absolute right-0 mt-1 w-36 bg-slate-950 border border-slate-800 rounded-lg shadow-xl z-30 overflow-hidden divide-y divide-slate-900">
                      {(["En attente", "Offre envoyée", "Signé", "Annulé"] as const).map((st) => (
                        <button
                          key={st}
                          onClick={() => handleStatusChange(selectedQuote.id, st)}
                          className="w-full text-left px-3 py-2 text-[10px] font-semibold text-slate-300 hover:bg-blue-600 hover:text-white transition-colors cursor-pointer flex items-center gap-1.5"
                        >
                          {selectedQuote.status === st && <Check size={10} className="text-emerald-400 shrink-0" />}
                          <span>{st}</span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Client Profile */}
              <div className="bg-slate-900/60 border border-slate-800/60 p-3 rounded-lg space-y-2.5">
                <p className="font-bold text-slate-200 uppercase tracking-wider text-[10px] text-slate-400">Fiche Client</p>
                <div className="grid grid-cols-2 gap-y-2 text-slate-300">
                  <div>
                    <p className="text-[9px] text-slate-500 font-semibold uppercase">Nom</p>
                    <p className="font-bold text-slate-200 mt-0.5">{selectedQuote.clientName}</p>
                  </div>
                  <div>
                    <p className="text-[9px] text-slate-500 font-semibold uppercase">Téléphone</p>
                    <a href={`tel:${selectedQuote.clientPhone}`} className="text-blue-400 font-mono font-bold mt-0.5 block hover:underline">
                      {selectedQuote.clientPhone}
                    </a>
                  </div>
                  <div>
                    <p className="text-[9px] text-slate-500 font-semibold uppercase">E-mail</p>
                    <a href={`mailto:${selectedQuote.clientEmail}`} className="text-blue-400 font-mono block mt-0.5 truncate hover:underline">
                      {selectedQuote.clientEmail}
                    </a>
                  </div>
                  <div>
                    <p className="text-[9px] text-slate-500 font-semibold uppercase">Type Client</p>
                    <span className="capitalize font-semibold text-slate-200 mt-0.5 block">{selectedQuote.clientType}</span>
                  </div>
                </div>
              </div>

              {/* Comments */}
              {selectedQuote.comments && (
                <div className="space-y-1.5">
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Commentaires & Cahier des charges</p>
                  <p className="bg-slate-900/40 p-3 rounded-lg border border-slate-850 text-slate-300 italic leading-relaxed">
                    "{selectedQuote.comments}"
                  </p>
                </div>
              )}

              {/* Product breakdown */}
              <div className="space-y-2">
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Quantités Demandées</p>
                <div className="bg-slate-900/50 rounded-lg divide-y divide-slate-850 max-h-[160px] overflow-y-auto pr-1">
                  {selectedQuote.items.map((it, idx) => (
                    <div key={idx} className="p-2.5 flex justify-between items-center gap-3">
                      <div className="min-w-0">
                        <p className="font-bold text-slate-200 truncate">{it.product.name.split("-")[0].trim()}</p>
                        <p className="text-[10px] text-slate-500 mt-0.5">{it.product.brand} • {it.product.price} DT</p>
                      </div>
                      <div className="text-right shrink-0">
                        <p className="font-bold text-slate-200 font-mono">{it.quantity} {it.product.unit}</p>
                        <p className="text-[10px] text-amber-300 font-mono font-bold">{(it.product.price * it.quantity).toLocaleString()} DT</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Total Estimate summary card */}
              <div className="pt-4 border-t border-slate-800 flex justify-between items-baseline">
                <span className="font-bold text-slate-400 uppercase text-[10px]">Chiffrage Total :</span>
                <span className="text-xl font-black text-amber-300 font-mono">{selectedQuote.totalAmount.toLocaleString()} DT</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
