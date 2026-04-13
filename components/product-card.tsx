"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { useCart } from "@/components/cart/cart-context";
import type { CatalogPerfume } from "@/lib/types/database";
import { pyramidSectionLabel } from "@/lib/perfume-pyramid";
import { PerfumeDetailsModal } from "@/components/perfume-details-modal";
import { Sparkles, Eye, Check } from "lucide-react";
import { toast } from "sonner";

type Props = { 
  perfume: CatalogPerfume;
  allPerfumes?: CatalogPerfume[];
};

const PYRAMID_ORDER = ["top", "heart", "base"] as const;

export function ProductCard({ perfume, allPerfumes }: Props) {
  const { addOrUpdate } = useCart();
  const [detailsOpen, setDetailsOpen] = useState(false);
  const [qty, setQty] = useState(1);

  const ref = perfume.reference_perfumes;
  const brandName = ref?.brands?.name ?? "Marca";
  const refName = ref?.name ?? "Referencia";
  const subtitle = `Inspirado en ${refName} — ${brandName}`;

  // Use the second image if available, otherwise the first
  const imageUrl = (perfume.perfume_images?.length ?? 0) > 1 
    ? perfume.perfume_images![1].url 
    : perfume.perfume_images?.[0]?.url ?? null;
    
  const supabaseBase = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
  const imageUnoptimized =
    !!imageUrl &&
    imageUrl.startsWith("http") &&
    (!supabaseBase || !imageUrl.startsWith(`${supabaseBase}/storage`));

  const handleAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    addOrUpdate(perfume.id, qty, {
      name: perfume.name,
      price: perfume.price,
      sizeMl: perfume.size_ml,
    });
    
    toast.success(`${perfume.name} añadido`, {
      description: `${qty} un. de ${perfume.size_ml}ml`,
      icon: <Check className="w-4 h-4 text-elix-gold" />,
      duration: 2000,
    });
    
    setQty(1);
  };

  return (
    <>
      <article 
        onClick={() => setDetailsOpen(true)}
        className="group relative flex flex-col overflow-hidden rounded-2xl border border-elix-gold/20 bg-elix-card/90 shadow-lg shadow-black/20 cursor-pointer transition-all hover:border-elix-gold/40 hover:shadow-xl hover:shadow-black/30 md:flex-row"
      >
        {imageUrl ? (
          <div className="relative aspect-square w-full min-h-[160px] overflow-hidden bg-elix-green/50 md:w-1/3 md:min-h-[250px]">
            <Image
              src={imageUrl}
              alt={perfume.name}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-110"
              sizes="(max-width: 768px) 50vw, 33vw"
              unoptimized={imageUnoptimized}
            />
            {/* Hover overlay - Hidden on mobile for clarity */}
            <div className="absolute inset-0 bg-elix-green/40 opacity-0 group-hover:opacity-100 transition-opacity hidden md:flex items-center justify-center">
              <div className="rounded-full bg-elix-gold p-3 text-elix-green">
                <Eye className="w-5 h-5" />
              </div>
            </div>
          </div>
        ) : null}
        
        <div className={`flex flex-1 flex-col gap-2 p-4 sm:p-6 md:p-8 ${!imageUrl ? 'w-full' : ''}`}>
          <div>
            <div className="flex justify-between items-start gap-2">
              <h2 className="font-display text-xl font-semibold text-elix-gold group-hover:text-elix-bone transition-colors leading-tight sm:text-2xl md:text-3xl">
                {perfume.name}
              </h2>
              {perfume.gender && (
                <span className="shrink-0 text-[8px] uppercase tracking-[0.1em] border border-elix-gold/30 px-1.5 py-0.5 rounded text-elix-gold/80 bg-elix-gold/5 font-bold md:text-[9px] md:tracking-[0.2em] md:px-2 md:py-1 md:rounded-md">
                  {perfume.gender}
                </span>
              )}
            </div>
            <p className="mt-0.5 text-[8px] font-bold tracking-[0.1em] text-elix-gold/60 uppercase line-clamp-1 md:mt-1 md:text-xs md:tracking-[0.2em]">{subtitle}</p>
          </div>

          <p className="text-xs leading-relaxed text-elix-bone/80 line-clamp-2 font-light sm:text-sm md:text-base">
            {perfume.description ?? "Una composición excepcional diseñada para elevar la presencia y el estilo personal."}
          </p>

          <div className="hidden grid-cols-1 gap-6 pt-2 md:grid md:pt-4">
            {perfume.accordBars.length > 0 ? (
              <div className="space-y-3">
                <h3 className="text-[10px] font-bold tracking-[0.3em] text-elix-gold/70 uppercase flex items-center gap-2">
                  <Sparkles className="w-3 h-3" />
                  Acordes principales
                </h3>
                <div className="flex flex-wrap gap-2">
                  {/* Show only top 3 accords as requested */}
                  {perfume.accordBars.slice(0, 3).map((bar) => (
                    <div 
                      key={bar.name} 
                      className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-elix-green/40 border border-white/5"
                    >
                      <div className="w-2 h-2 rounded-full" style={{ backgroundColor: bar.hex }} />
                      <span className="text-[11px] font-medium text-elix-bone/90 tracking-wide">{bar.name}</span>
                    </div>
                  ))}
                  {perfume.accordBars.length > 3 && (
                    <span className="text-[11px] text-elix-gold/50 flex items-center italic">
                      +{perfume.accordBars.length - 3} más
                    </span>
                  )}
                </div>
              </div>
            ) : null}
          </div>

          <div className="mt-auto flex flex-col gap-3 border-t border-elix-gold/15 pt-3 sm:gap-4 sm:pt-4 md:pt-6 md:flex-row md:items-end md:justify-between">
            <div className="space-y-0.5">
              <p className="text-[8px] font-bold tracking-widest text-elix-gold/40 uppercase md:text-[10px]">Precio</p>
              <p className="font-display text-lg text-elix-gold sm:text-xl md:text-2xl">
                ${perfume.price.toFixed(0)} <span className="text-[10px] text-elix-bone/40 font-sans tracking-normal font-normal md:text-sm">/ {perfume.size_ml}ml</span>
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 sm:gap-3" onClick={(e) => e.stopPropagation()}>
              <div className="flex items-center rounded-lg border border-elix-gold/40 bg-elix-green/20">
                <button
                  type="button"
                  aria-label="Menos"
                  className="px-2 py-1 text-elix-gold hover:bg-elix-gold/10 transition-colors sm:px-4 sm:py-2"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                >
                  −
                </button>
                <span className="min-w-6 text-center text-xs tabular-nums font-bold sm:min-w-8 sm:text-sm">
                  {qty}
                </span>
                <button
                  type="button"
                  aria-label="Más"
                  className="px-2 py-1 text-elix-gold hover:bg-elix-gold/10 transition-colors sm:px-4 sm:py-2"
                  onClick={() => setQty((q) => q + 1)}
                >
                  +
                </button>
              </div>
              <button
                type="button"
                onClick={handleAdd}
                className="flex-1 rounded-lg bg-elix-gold px-3 py-2 text-[10px] font-bold tracking-[0.1em] text-elix-green uppercase transition-all hover:scale-105 active:scale-95 shadow-[0_4px_12px_rgba(212,175,55,0.2)] sm:px-6 sm:py-2.5 sm:text-xs sm:tracking-[0.15em] md:flex-none"
              >
                Añadir
              </button>
            </div>
          </div>
        </div>
      </article>

      <PerfumeDetailsModal 
        perfume={perfume}
        allPerfumes={allPerfumes}
        isOpen={detailsOpen}
        onClose={() => setDetailsOpen(false)}
      />
    </>
  );
}
