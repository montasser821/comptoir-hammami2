import { useState, useRef, useEffect } from "react";
import { Send, Bot, HelpCircle, Sparkles, RefreshCw, AlertCircle, ShoppingBag } from "lucide-react";
import { Product } from "../types";

interface Message {
  role: "user" | "assistant";
  content: string;
  isMock?: boolean;
}

interface AIAdvisorProps {
  onAddProductToCart: (product: Product) => void;
  products: Product[];
}

export default function AIAdvisor({ onAddProductToCart, products }: AIAdvisorProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content: "Bonjour ! Je suis **Conseiller Hammami**, votre assistant technique virtuel. Je peux vous aider à estimer les quantités de matériaux nécessaires (ciment, carrelage, radiateurs) ou vous conseiller sur le meilleur choix de sanitaire et plomberie. Quel est votre projet aujourd'hui ?"
    }
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const quickPrompts = [
    { label: "🧮 Calculer sacs de ciment", text: "Bonjour, pouvez-vous m'aider à calculer le nombre exact de sacs de ciment pour couler une dalle en béton de 15m² avec 10cm d'épaisseur ?" },
    { label: "📐 Calculer mon carrelage", text: "Je souhaite poser du carrelage dans une pièce de 40m². Combien de cartons/m² dois-je commander, en comptant les pertes ?" },
    { label: "🔥 Puissance radiateurs salon", text: "Quelle puissance de chauffage central me faut-il pour un salon de 25m² à Tunis, et quels modèles conseillez-vous ?" },
    { label: "🚿 Équipement de salle de bain", text: "Quels sont vos conseils pour équiper une salle de bain moderne et économique en eau ?" }
  ];

  // Auto Scroll
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  const handleSend = async (textToSend: string) => {
    if (!textToSend.trim()) return;

    setError(null);
    const newMessages: Message[] = [...messages, { role: "user", content: textToSend }];
    setMessages(newMessages);
    setInput("");
    setIsLoading(true);

    try {
      const response = await fetch("/api/conseiller", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: newMessages }),
      });

      if (!response.ok) {
        throw new Error("Erreur de connexion avec le serveur d'IA");
      }

      const data = await response.json();
      setMessages([...newMessages, { role: "assistant", content: data.content, isMock: data.isMock }]);
    } catch (err: any) {
      console.error(err);
      setError("Désolé, l'assistant rencontre des difficultés techniques temporaires. Veuillez essayer de formuler à nouveau votre question.");
    } finally {
      setIsLoading(false);
    }
  };

  const resetChat = () => {
    setMessages([
      {
        role: "assistant",
        content: "Bonjour ! Je suis **Conseiller Hammami**, votre assistant technique virtuel. Je peux vous aider à estimer les quantités de matériaux nécessaires (ciment, carrelage, radiateurs) ou vous conseiller sur le meilleur choix de sanitaire et plomberie. Quel est votre projet aujourd'hui ?"
      }
    ]);
    setError(null);
  };

  // Check if response mentions specific products to display quick-add buttons
  const detectProductsInResponse = (text: string) => {
    const lowercase = text.toLowerCase();
    const suggested: Product[] = [];
    
    if (lowercase.includes("rak") || lowercase.includes("cuvette") || lowercase.includes("suspendue")) {
      const p = products.find(x => x.id === "san-1");
      if (p) suggested.push(p);
    }
    if (lowercase.includes("grohe") || lowercase.includes("mitigeur")) {
      const p = products.find(x => x.id === "san-2");
      if (p) suggested.push(p);
    }
    if (lowercase.includes("somocer") || lowercase.includes("baignoire")) {
      const p = products.find(x => x.id === "san-3");
      if (p) suggested.push(p);
    }
    if (lowercase.includes("marbre") || lowercase.includes("carrara") || lowercase.includes("cérame")) {
      const p = products.find(x => x.id === "car-1");
      if (p) suggested.push(p);
    }
    if (lowercase.includes("parquet") || lowercase.includes("chêne") || lowercase.includes("lame")) {
      const p = products.find(x => x.id === "car-2");
      if (p) suggested.push(p);
    }
    if (lowercase.includes("ciment") || lowercase.includes("sotacib") || lowercase.includes("carthage")) {
      const p = products.find(x => x.id === "mat-1");
      if (p) suggested.push(p);
    }
    if (lowercase.includes("sika") || lowercase.includes("étanchéité")) {
      const p = products.find(x => x.id === "mat-2");
      if (p) suggested.push(p);
    }
    if (lowercase.includes("brique") || lowercase.includes("rouge")) {
      const p = products.find(x => x.id === "mat-3");
      if (p) suggested.push(p);
    }
    if (lowercase.includes("chaudière") || lowercase.includes("chappée")) {
      const p = products.find(x => x.id === "plu-1");
      if (p) suggested.push(p);
    }
    if (lowercase.includes("radiateur") || lowercase.includes("fondital")) {
      const p = products.find(x => x.id === "plu-2");
      if (p) suggested.push(p);
    }
    if (lowercase.includes("multicouche") || lowercase.includes("giacomini")) {
      const p = products.find(x => x.id === "plu-3");
      if (p) suggested.push(p);
    }
    if (lowercase.includes("dewalt") || lowercase.includes("perceuse")) {
      const p = products.find(x => x.id === "qui-1");
      if (p) suggested.push(p);
    }

    return Array.from(new Set(suggested)); // remove duplicates
  };

  return (
    <div className="bg-white rounded-xl shadow-lg border border-gray-100 flex flex-col h-[600px] overflow-hidden" id="ai-advisor-panel">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-700 to-blue-900 px-6 py-4 flex items-center justify-between text-white">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-white/10 rounded-lg">
            <Bot size={22} className="text-blue-100" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h4 className="font-bold text-sm tracking-wide">Conseiller Technique Hammami</h4>
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            </div>
            <p className="text-[11px] text-blue-200">Calculateur d'ingénierie & Expert Matériaux</p>
          </div>
        </div>
        <button
          onClick={resetChat}
          title="Réinitialiser la discussion"
          className="text-white/80 hover:text-white hover:bg-white/10 p-1.5 rounded-lg transition-colors"
        >
          <RefreshCw size={15} />
        </button>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-slate-50/50">
        {messages.map((msg, idx) => {
          const isAssistant = msg.role === "assistant";
          const suggestedProducts = isAssistant ? detectProductsInResponse(msg.content) : [];

          return (
            <div key={idx} className={`flex gap-3.5 ${isAssistant ? "justify-start" : "justify-end"}`}>
              {isAssistant && (
                <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center shrink-0 border border-blue-200">
                  <Bot size={16} />
                </div>
              )}
              <div className="max-w-[85%] space-y-2">
                <div
                  className={`p-4 rounded-2xl text-sm ${
                    isAssistant
                      ? "bg-white text-gray-800 border border-gray-100 rounded-tl-none shadow-xs"
                      : "bg-blue-600 text-white rounded-tr-none shadow-sm"
                  }`}
                >
                  <p className="whitespace-pre-line leading-relaxed">
                    {msg.content.replace(/\*\*(.*?)\*\*/g, "$1")}
                  </p>
                  
                  {isAssistant && msg.isMock && (
                    <div className="mt-3 pt-2 border-t border-slate-100 flex items-center gap-1.5 text-[10px] text-amber-600 font-mono">
                      <Sparkles size={10} className="fill-amber-500 text-amber-500" />
                      <span>Mode Démo Virtuelle de Calcul</span>
                    </div>
                  )}
                </div>

                {/* Display context recommendation actions for high conversion */}
                {isAssistant && suggestedProducts.length > 0 && (
                  <div className="bg-blue-50/60 rounded-xl p-3 border border-blue-100 space-y-2 mt-2">
                    <div className="flex items-center gap-1.5 text-xs font-semibold text-blue-800">
                      <ShoppingBag size={13} />
                      <span>Ajouter les matériaux suggérés au devis :</span>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {suggestedProducts.map((p) => (
                        <button
                          key={p.id}
                          onClick={() => onAddProductToCart(p)}
                          className="text-xs bg-white text-blue-700 font-semibold border border-blue-200 hover:bg-blue-600 hover:text-white px-3 py-1.5 rounded-lg shadow-2xs transition-colors cursor-pointer flex items-center gap-1"
                        >
                          + Ajouter {p.name.split("-")[0].trim()} ({p.price} DT/{p.unit})
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          );
        })}

        {isLoading && (
          <div className="flex gap-3.5 justify-start">
            <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center shrink-0 animate-spin">
              <RefreshCw size={16} />
            </div>
            <div className="max-w-[85%] bg-white p-4 rounded-2xl rounded-tl-none border border-gray-100 shadow-2xs">
              <div className="flex items-center gap-2 text-gray-400 text-sm">
                <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce"></span>
                <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce delay-100"></span>
                <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce delay-200"></span>
                <span className="text-xs ml-1">Le Conseiller Hammami calcule...</span>
              </div>
            </div>
          </div>
        )}

        {error && (
          <div className="p-3 bg-red-50 border border-red-100 rounded-xl text-xs text-red-600 flex items-start gap-2">
            <AlertCircle size={15} className="shrink-0 text-red-500 mt-0.5" />
            <span>{error}</span>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Quick Prompts */}
      {messages.length === 1 && (
        <div className="p-4 border-t border-gray-50 bg-slate-50/40">
          <p className="text-xs font-semibold text-gray-500 mb-2 flex items-center gap-1">
            <HelpCircle size={13} className="text-blue-500" />
            <span>Sélectionnez un exemple de calcul ou conseil technique :</span>
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
            {quickPrompts.map((p, idx) => (
              <button
                key={idx}
                onClick={() => handleSend(p.text)}
                className="text-left text-xs bg-white hover:bg-blue-50 hover:border-blue-200 border border-gray-200 p-2.5 rounded-lg font-medium text-gray-700 transition-colors shadow-2xs cursor-pointer"
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Footer Form */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSend(input);
        }}
        className="p-4 border-t border-gray-100 bg-white flex gap-2"
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Posez une question technique ou formulez vos dimensions..."
          disabled={isLoading}
          className="flex-1 px-4 py-2.5 bg-slate-50 border border-gray-200 focus:border-blue-500 focus:bg-white focus:outline-hidden rounded-xl text-sm transition-colors text-gray-800"
        />
        <button
          type="submit"
          disabled={isLoading || !input.trim()}
          className="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-200 disabled:text-gray-400 text-white p-3 rounded-xl transition-colors cursor-pointer flex items-center justify-center shadow-md shadow-blue-500/10 shrink-0"
        >
          <Send size={16} />
        </button>
      </form>
    </div>
  );
}
