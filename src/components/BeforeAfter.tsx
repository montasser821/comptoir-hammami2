import React, { useState, useRef, MouseEvent, TouchEvent } from "react";
import { Sparkles, Eye } from "lucide-react";

interface BeforeAfterProps {
  key?: string | number;
  beforeImage: string;
  afterImage: string;
  title: string;
  location: string;
  duration: string;
  review?: string;
}

export default function BeforeAfter({
  beforeImage,
  afterImage,
  title,
  location,
  duration,
  review
}: BeforeAfterProps) {
  const [sliderPosition, setSliderPosition] = useState<number>(50); // percentage (0 to 100)
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const position = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPosition(position);
  };

  const handleMouseMove = (e: MouseEvent) => {
    handleMove(e.clientX);
  };

  const handleTouchMove = (e: TouchEvent) => {
    if (e.touches.length > 0) {
      handleMove(e.touches[0].clientX);
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-md border border-gray-100 overflow-hidden" id="before-after-card">
      <div className="p-6 border-b border-gray-50 flex flex-wrap justify-between items-center gap-4">
        <div>
          <span className="text-xs font-mono font-medium text-blue-600 bg-blue-50 px-2.5 py-1 rounded-full uppercase tracking-wider">
            Étude de Cas : Réalisation Réelle
          </span>
          <h4 className="text-lg font-bold text-gray-900 mt-1">{title}</h4>
          <p className="text-xs text-gray-500 mt-0.5">{location} • <span className="text-blue-600 font-medium">{duration}</span></p>
        </div>
        <div className="flex items-center gap-2 text-xs text-gray-400 font-mono">
          <Eye size={14} className="text-gray-400" />
          <span>Glissez pour comparer</span>
        </div>
      </div>

      {/* Interactive Slider Area */}
      <div
        ref={containerRef}
        onMouseMove={handleMouseMove}
        onTouchMove={handleTouchMove}
        className="relative h-[320px] md:h-[400px] w-full overflow-hidden cursor-ew-resize select-none"
      >
        {/* BEFORE IMAGE (Full size, underneath) */}
        <img
          src={beforeImage}
          alt="Avant les travaux"
          className="absolute inset-0 h-full w-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute top-4 left-4 bg-black/70 backdrop-blur-xs text-white text-xs font-bold uppercase tracking-widest px-2.5 py-1 rounded-md z-10 border border-white/10">
          Avant
        </div>

        {/* AFTER IMAGE (Clipped on top) */}
        <div
          className="absolute inset-y-0 left-0 right-0 h-full overflow-hidden transition-all duration-75"
          style={{ width: `${sliderPosition}%` }}
        >
          <img
            src={afterImage}
            alt="Après les travaux"
            className="absolute inset-0 h-full w-full object-cover max-w-none"
            style={{ width: containerRef.current?.getBoundingClientRect().width }}
            referrerPolicy="no-referrer"
          />
          <div className="absolute top-4 right-4 bg-blue-600 text-white text-xs font-bold uppercase tracking-widest px-2.5 py-1 rounded-md z-10 shadow-sm border border-blue-400">
            Après
          </div>
        </div>

        {/* SLIDER LINE & HANDLE BAR */}
        <div
          className="absolute inset-y-0 w-1 bg-white cursor-ew-resize z-20 shadow-[0_0_10px_rgba(0,0,0,0.3)]"
          style={{ left: `${sliderPosition}%` }}
        >
          <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-9 h-9 bg-white text-blue-600 rounded-full shadow-lg border border-gray-200 flex items-center justify-center z-30 transition-transform hover:scale-110 active:scale-95">
            <svg
              className="w-5 h-5 fill-current"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M8 7l-5 5 5 5V7zm8 0l5 5-5 5V7z" />
            </svg>
          </div>
        </div>
      </div>

      {review && (
        <div className="p-6 bg-slate-50 border-t border-gray-100 flex gap-3.5 items-start">
          <div className="p-2 bg-amber-50 rounded-lg text-amber-500 shrink-0">
            <Sparkles size={18} className="fill-amber-500" />
          </div>
          <div>
            <p className="text-sm font-medium text-gray-800 italic">"{review}"</p>
            <p className="text-xs text-gray-500 mt-1.5 font-semibold">— Client satisfait de la région</p>
          </div>
        </div>
      )}
    </div>
  );
}
