"use client";

import Image from "next/image";
import Link from "next/link";
import type { CatalogPerfume } from "@/lib/types/database";

type Props = {
  perfume: CatalogPerfume;
};

function isUnoptimizedImage(url: string): boolean {
  const supabaseBase = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
  return (
    url.startsWith("http") &&
    (!supabaseBase || !url.startsWith(`${supabaseBase}/storage`))
  );
}

import { useState } from "react";
import { PerfumeDetailsModal } from "@/components/perfume-details-modal";

export function PerfumeShowcaseCard({ perfume }: Props) {
  const [detailsOpen, setDetailsOpen] = useState(false);
  const primaryImage = perfume.perfume_images?.[0]?.url ?? null;
  const secondaryImage = perfume.perfume_images?.[1]?.url ?? null;
  const reference = perfume.reference_perfumes;
  const brandName = reference?.brands?.name ?? "Marca";
  const refName = reference?.name ?? "Referencia";
  const inspiredBy = `Inspirado en ${refName} — ${brandName}`;

  return (
    <>
      <article className="group relative grid lg:grid-cols-[1.4fr_1fr] gap-0 overflow-visible rounded-2xl bg-elix-card/20 backdrop-blur-sm border border-elix-gold/10 transition-all hover:border-elix-gold/30">
        {/* Main Image Container */}
        <div className="relative min-h-[400px] overflow-hidden rounded-t-2xl lg:rounded-l-2xl lg:rounded-tr-none">
          {primaryImage ? (
            <Image
              src={primaryImage}
              alt={perfume.name}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-110"
              sizes="(max-width: 1024px) 100vw, 50vw"
              unoptimized={isUnoptimizedImage(primaryImage)}
            />
          ) : (
            <div className="flex h-full items-center justify-center bg-elix-green/40 text-elix-bone/30">
              Sin imagen principal
            </div>
          )}
          {/* Overlay Gradient */}
          <div className="absolute inset-0 bg-gradient-to-r from-elix-green/60 to-transparent hidden lg:block" />
          <div className="absolute inset-0 bg-gradient-to-t from-elix-green/80 to-transparent lg:hidden" />
        </div>

        {/* Content Container */}
        <div className="relative flex flex-col justify-center p-8 lg:p-12 lg:pr-32">
          <div className="space-y-4">
            <div className="inline-block border-l-2 border-elix-gold pl-4">
              <h3 className="font-display text-4xl sm:text-5xl text-elix-gold leading-tight tracking-tight">
                {perfume.name}
              </h3>
              <p className="mt-1 text-xs font-bold tracking-[0.25em] text-elix-bone/60 uppercase">
                {inspiredBy}
              </p>
            </div>
            
            <p className="text-lg leading-relaxed text-elix-bone/80 font-light max-w-md">
              {perfume.description ?? "Una fragancia diseñada para dejar una huella imborrable. Sofisticación y carácter en cada gota."}
            </p>

            <div className="flex items-baseline gap-4 pt-4">
              <span className="font-display text-3xl text-elix-bone">${perfume.price.toFixed(0)}</span>
              <span className="text-sm tracking-widest text-elix-gold/60 uppercase">{perfume.size_ml}ml — Extracto</span>
            </div>

            <div className="pt-8">
              <button
                onClick={() => setDetailsOpen(true)}
                className="group/btn inline-flex items-center gap-4 rounded-full border border-elix-gold/40 px-8 py-3 text-xs font-bold tracking-[0.2em] text-elix-gold uppercase transition-all hover:bg-elix-gold hover:text-elix-green"
              >
                <span>Ver Detalles</span>
                <div className="w-8 h-px bg-elix-gold transition-all group-hover/btn:w-12 group-hover/btn:bg-elix-green" />
              </button>
            </div>
          </div>
        </div>

        {/* Floating Secondary Image (The one you like!) */}
        <div className="absolute -right-12 -bottom-16 hidden lg:block w-72 h-80 z-20 pointer-events-none transition-transform duration-500 group-hover:translate-y-[-10px] group-hover:rotate-[-2deg]">
          {secondaryImage ? (
            <Image
              src={secondaryImage}
              alt={`${perfume.name} detalle`}
              fill
              className="object-contain drop-shadow-[0_20px_50px_rgba(0,0,0,0.8)]"
              sizes="288px"
              unoptimized={isUnoptimizedImage(secondaryImage)}
            />
          ) : null}
        </div>

        {/* Decorative Elements */}
        <div className="absolute top-8 right-8 text-elix-gold/10 font-display text-8xl pointer-events-none select-none hidden lg:block">
          0{perfume.id}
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
