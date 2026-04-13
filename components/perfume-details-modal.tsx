"use client";

import Image from "next/image";
import { X, Sparkles, Droplets, Wind, Layers, ShoppingCart, Check } from "lucide-react";
import type { CatalogPerfume } from "@/lib/types/database";
import { pyramidSectionLabel } from "@/lib/perfume-pyramid";
import { useEffect, useMemo, useState } from "react";
import { useCart } from "@/components/cart/cart-context";
import { toast } from "sonner";

type Props = {
  perfume: CatalogPerfume;
  allPerfumes?: CatalogPerfume[];
  isOpen: boolean;
  onClose: () => void;
};

const PYRAMID_ORDER = ["top", "heart", "base"] as const;

export function PerfumeDetailsModal({ perfume: initialPerfume, allPerfumes, isOpen, onClose }: Props) {
  const { addOrUpdate } = useCart();
  const [currentPerfume, setCurrentPerfume] = useState(initialPerfume);

  useEffect(() => {
    setCurrentPerfume(initialPerfume);
  }, [initialPerfume]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  const variants = useMemo(() => {
    if (!allPerfumes) return [];
    return allPerfumes
      .filter(p => p.reference_perfume_id === currentPerfume.reference_perfume_id)
      .sort((a, b) => a.size_ml - b.size_ml);
  }, [allPerfumes, currentPerfume.reference_perfume_id]);

  const pyramidSections = useMemo(() => {
    return PYRAMID_ORDER.filter(
      (k) => (currentPerfume.pyramidByLevel[k]?.length ?? 0) > 0,
    ).map((key) => ({
      key,
      label: pyramidSectionLabel(key),
      notes: currentPerfume.pyramidByLevel[key] ?? [],
      icon: key === "top" ? Wind : key === "heart" ? Droplets : Layers,
    }));
  }, [currentPerfume.pyramidByLevel]);

  const handleAddToCart = () => {
    addOrUpdate(currentPerfume.id, 1, {
      name: currentPerfume.name,
      price: currentPerfume.price,
      sizeMl: currentPerfume.size_ml,
    });
    
    toast.success(`${currentPerfume.name} añadido`, {
      description: `1 un. de ${currentPerfume.size_ml}ml`,
      icon: <Check className="w-4 h-4 text-elix-gold" />,
      duration: 2000,
    });
  };

  if (!isOpen) return null;

  const ref = currentPerfume.reference_perfumes;
  const brandName = ref?.brands?.name ?? "Marca";
  const refName = ref?.name ?? "Referencia";
  const subtitle = `Inspirado en ${refName} — ${brandName}`;
  const imageUrl = (currentPerfume.perfume_images?.length ?? 0) > 1 
    ? currentPerfume.perfume_images![1].url 
    : currentPerfume.perfume_images?.[0]?.url ?? null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 lg:p-8">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-elix-green/90 backdrop-blur-md transition-opacity"
        onClick={onClose}
      />
      
      {/* Modal Container */}
      <div className="relative w-full max-w-5xl h-full max-h-[90vh] overflow-hidden rounded-3xl border border-elix-gold/20 bg-elix-card shadow-2xl animate-in fade-in zoom-in duration-300 flex flex-col"
           onClick={(e) => e.stopPropagation()}>
        
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute right-6 top-6 z-[110] rounded-full bg-elix-green/50 p-2 text-elix-gold/70 hover:bg-elix-gold hover:text-elix-green transition-all"
        >
          <X className="w-6 h-6" />
        </button>

        <div className="flex flex-col lg:grid lg:grid-cols-[1fr_1.5fr] flex-1 overflow-y-auto custom-scrollbar">
          
          {/* Left Side: Image & Highlights - Sticky on Desktop */}
          <div className="relative h-[350px] shrink-0 lg:h-full lg:sticky lg:top-0 bg-elix-green/30">
            {imageUrl ? (
              <Image
                src={imageUrl}
                alt={currentPerfume.name}
                fill
                className="object-contain p-8 lg:p-12 drop-shadow-2xl"
                sizes="(max-width: 1024px) 100vw, 40vw"
              />
            ) : null}
            <div className="absolute inset-0 bg-gradient-to-t from-elix-green/60 to-transparent" />
          </div>

          {/* Right Side: Details */}
          <div className="flex flex-col p-6 sm:p-10 lg:p-12 space-y-8 lg:space-y-10">
            
            {/* Header */}
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <h2 className="font-display text-4xl sm:text-5xl text-elix-gold leading-tight">
                  {currentPerfume.name}
                </h2>
                {currentPerfume.gender && (
                  <span className="text-[10px] uppercase tracking-widest border border-elix-gold/30 px-3 py-1 rounded-full text-elix-gold/80 bg-elix-gold/5">
                    {currentPerfume.gender}
                  </span>
                )}
              </div>
              <p className="text-sm font-medium tracking-wide text-elix-bone/60 uppercase">
                {subtitle}
              </p>
            </div>

            {/* Description */}
            <div className="space-y-4">
              <h3 className="text-xs font-bold tracking-[0.3em] text-elix-gold uppercase flex items-center gap-2">
                <Sparkles className="w-3 h-3" />
                El Carácter
              </h3>
              <p className="text-lg leading-relaxed text-elix-bone/80 font-light italic">
                {currentPerfume.description ?? "Una composición excepcional diseñada para elevar la presencia y el estilo personal."}
              </p>
            </div>

            {/* Main Accords Grid */}
            <div className="space-y-6">
              <h3 className="text-xs font-bold tracking-[0.3em] text-elix-gold uppercase">
                Acordes Principales
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {currentPerfume.accordBars.map((bar, index) => {
                  const calculatedPct = Math.max(20, 100 - (index * (80 / Math.max(1, currentPerfume.accordBars.length - 1))));
                  
                  return (
                    <div key={bar.name} className="space-y-1.5">
                      <div className="flex justify-between items-center text-[10px] text-elix-bone/50 uppercase tracking-widest">
                        <span>{bar.name}</span>
                        <span>{calculatedPct.toFixed(0)}%</span>
                      </div>
                      <div className="h-2 w-full bg-elix-green/50 rounded-full overflow-hidden">
                        <div 
                          className="h-full transition-all duration-1000 ease-out"
                          style={{ width: `${calculatedPct}%`, backgroundColor: bar.hex }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Olfactory Pyramid */}
            <div className="space-y-6 pt-4 border-t border-elix-gold/10">
              <h3 className="text-xs font-bold tracking-[0.3em] text-elix-gold uppercase">
                Pirámide Olfativa
              </h3>
              <div className="grid gap-8">
                {pyramidSections.map((section) => (
                  <div key={section.key} className="flex gap-6 items-start group">
                    <div className="mt-1 flex-shrink-0 w-10 h-10 rounded-xl bg-elix-green/50 flex items-center justify-center border border-elix-gold/10 group-hover:border-elix-gold/40 transition-colors">
                      <section.icon className="w-5 h-5 text-elix-gold/70" />
                    </div>
                    <div className="space-y-2">
                      <p className="text-[10px] font-bold tracking-widest text-elix-gold/50 uppercase">
                        Notas de {section.label}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {section.notes.map((n) => (
                          <span 
                            key={n.name}
                            className="text-sm text-elix-bone/90 bg-elix-green/30 px-3 py-1 rounded-lg border border-white/5"
                          >
                            {n.name}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Variants / Sizes Selection */}
            {variants.length > 1 && (
              <div className="space-y-4 pt-4 border-t border-elix-gold/10">
                <h3 className="text-xs font-bold tracking-[0.3em] text-elix-gold uppercase">
                  Presentaciones Disponibles
                </h3>
                <div className="flex flex-wrap gap-3">
                  {variants.map((v) => (
                    <button
                      key={v.id}
                      onClick={() => setCurrentPerfume(v)}
                      className={`px-4 py-2 rounded-xl text-sm font-medium transition-all border ${
                        currentPerfume.id === v.id
                          ? "bg-elix-gold text-elix-green border-elix-gold"
                          : "bg-elix-green/40 text-elix-bone/60 border-elix-gold/20 hover:border-elix-gold/50"
                      }`}
                    >
                      {v.size_ml}ml
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Footer / Specs & Add to Cart */}
            <div className="pt-8 border-t border-elix-gold/10 flex flex-col sm:flex-row items-center justify-between gap-8">
              <div className="flex items-center gap-10">
                <div className="space-y-1 text-center sm:text-left">
                  <p className="text-[10px] font-bold tracking-widest text-elix-gold/40 uppercase">Presentación</p>
                  <p className="text-2xl text-elix-bone font-display tracking-tight">
                    {currentPerfume.size_ml}ml <span className="text-sm text-elix-bone/40 font-sans tracking-normal italic block sm:inline">— Extracto de Perfume</span>
                  </p>
                </div>
                <div className="text-center sm:text-right">
                  <p className="text-[10px] font-bold tracking-widest text-elix-gold/40 uppercase">Precio</p>
                  <p className="text-4xl text-elix-gold font-display tracking-tight">${currentPerfume.price.toFixed(0)}</p>
                </div>
              </div>

              <button
                onClick={handleAddToCart}
                className="w-full sm:w-auto group relative overflow-hidden rounded-full bg-elix-gold px-8 py-4 text-sm font-bold tracking-[0.2em] text-elix-green uppercase transition-all hover:bg-elix-bone hover:shadow-[0_0_25px_rgba(212,175,55,0.4)] active:scale-95 flex items-center justify-center gap-3"
              >
                <ShoppingCart className="w-4 h-4 transition-transform group-hover:-translate-y-1" />
                <span>Añadir al Carrito</span>
              </button>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
