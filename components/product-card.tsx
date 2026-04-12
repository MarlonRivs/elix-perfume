"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { useCart } from "@/components/cart/cart-context";
import type { CatalogPerfume } from "@/lib/types/database";
import { pyramidSectionLabel } from "@/lib/perfume-pyramid";
import { PerfumeDetailsModal } from "@/components/perfume-details-modal";
import { Sparkles, Eye } from "lucide-react";

type Props = { perfume: CatalogPerfume };

const PYRAMID_ORDER = ["top", "heart", "base"] as const;

export function ProductCard({ perfume }: Props) {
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
    setQty(1);
  };

  return (
    <>
      <article 
        onClick={() => setDetailsOpen(true)}
        className="group flex flex-col md:flex-row overflow-hidden rounded-2xl border border-elix-gold/20 bg-elix-card/90 shadow-lg shadow-black/20 cursor-pointer transition-all hover:border-elix-gold/40 hover:shadow-xl hover:shadow-black/30"
      >
        {imageUrl ? (
          <div className="relative aspect-square w-full md:w-1/3 min-h-[250px] overflow-hidden bg-elix-green/50">
            <Image
              src={imageUrl}
              alt={perfume.name}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-110"
              sizes="(max-width: 768px) 100vw, 33vw"
              unoptimized={imageUnoptimized}
            />
            {/* Hover overlay */}
            <div className="absolute inset-0 bg-elix-green/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
              <div className="rounded-full bg-elix-gold p-3 text-elix-green">
                <Eye className="w-5 h-5" />
              </div>
            </div>
          </div>
        ) : null}
        
        <div className={`flex flex-1 flex-col gap-3 p-6 sm:p-8 ${!imageUrl ? 'w-full' : ''}`}>
          <div>
            <div className="flex justify-between items-start">
              <h2 className="font-display text-3xl font-semibold text-elix-gold group-hover:text-elix-bone transition-colors leading-tight">
                {perfume.name}
              </h2>
              {perfume.gender && (
                <span className="text-[9px] uppercase tracking-[0.2em] border border-elix-gold/30 px-2 py-1 rounded-md text-elix-gold/80 bg-elix-gold/5 font-bold">
                  {perfume.gender}
                </span>
              )}
            </div>
            <p className="mt-1 text-xs font-bold tracking-[0.2em] text-elix-gold/60 uppercase">{subtitle}</p>
          </div>

          <p className="text-base leading-relaxed text-elix-bone/80 line-clamp-2 font-light">
            {perfume.description ?? "Una composición excepcional diseñada para elevar la presencia y el estilo personal."}
          </p>

          <div className="grid grid-cols-1 gap-6 pt-4">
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

          <div className="mt-auto flex flex-col gap-4 border-t border-elix-gold/15 pt-6 sm:flex-row sm:items-end sm:justify-between">
            <div className="space-y-1">
              <p className="text-[10px] font-bold tracking-widest text-elix-gold/40 uppercase">Precio</p>
              <p className="font-display text-2xl text-elix-gold">
                ${perfume.price.toFixed(0)} <span className="text-sm text-elix-bone/40 font-sans tracking-normal font-normal">/ {perfume.size_ml}ml</span>
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3" onClick={(e) => e.stopPropagation()}>
              <div className="flex items-center rounded-lg border border-elix-gold/40 bg-elix-green/20">
                <button
                  type="button"
                  aria-label="Menos"
                  className="px-4 py-2 text-elix-gold hover:bg-elix-gold/10 transition-colors"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                >
                  −
                </button>
                <span className="min-w-8 text-center text-sm tabular-nums font-bold">
                  {qty}
                </span>
                <button
                  type="button"
                  aria-label="Más"
                  className="px-4 py-2 text-elix-gold hover:bg-elix-gold/10 transition-colors"
                  onClick={() => setQty((q) => q + 1)}
                >
                  +
                </button>
              </div>
              <button
                type="button"
                onClick={handleAdd}
                className="rounded-lg bg-elix-gold px-6 py-2.5 text-xs font-bold tracking-[0.15em] text-elix-green uppercase transition-all hover:scale-105 active:scale-95 shadow-[0_4px_12px_rgba(212,175,55,0.2)]"
              >
                Añadir
              </button>
            </div>
          </div>
        </div>
      </article>

      <PerfumeDetailsModal 
        perfume={perfume}
        isOpen={detailsOpen}
        onClose={() => setDetailsOpen(false)}
      />
    </>
  );
}
