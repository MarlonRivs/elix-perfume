"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { useCart } from "@/components/cart/cart-context";
import type { CatalogPerfume } from "@/lib/types/database";
import { pyramidSectionLabel } from "@/lib/perfume-pyramid";

type Props = { perfume: CatalogPerfume };

const PYRAMID_ORDER = ["top", "heart", "base"] as const;

export function ProductCard({ perfume }: Props) {
  const { addOrUpdate } = useCart();
  const [pyramidOpen, setPyramidOpen] = useState(false);
  const [qty, setQty] = useState(1);

  const ref = perfume.reference_perfumes;
  const brandName = ref?.brands?.name ?? "Marca";
  const refName = ref?.name ?? "Referencia";
  const subtitle = `Inspirado en ${refName} — ${brandName}`;

  const imageUrl = perfume.perfume_images?.[0]?.url ?? null;
  const supabaseBase = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
  const imageUnoptimized =
    !!imageUrl &&
    imageUrl.startsWith("http") &&
    (!supabaseBase || !imageUrl.startsWith(`${supabaseBase}/storage`));

  const pyramidSections = useMemo(() => {
    return PYRAMID_ORDER.filter(
      (k) => (perfume.pyramidByLevel[k]?.length ?? 0) > 0,
    ).map((key) => ({
      key,
      label: pyramidSectionLabel(key),
      notes: perfume.pyramidByLevel[key] ?? [],
    }));
  }, [perfume.pyramidByLevel]);

  const handleAdd = () => {
    addOrUpdate(perfume.id, qty, {
      name: perfume.name,
      price: perfume.price,
      sizeMl: perfume.size_ml,
    });
    setQty(1);
  };

  return (
    <article className="flex flex-col overflow-hidden rounded-xl border border-elix-gold/20 bg-elix-card/90 shadow-lg shadow-black/20">
      <div className="flex flex-1 flex-col gap-3 p-5 sm:p-6">
        <div>
          <h2 className="font-display text-2xl font-semibold text-elix-gold sm:text-3xl">
            {perfume.name}
          </h2>
          <p className="mt-1 text-sm font-medium text-elix-gold/90">{subtitle}</p>
        </div>
        <p className="text-base leading-relaxed text-elix-bone/95">
          {perfume.description ?? "Sin descripción."}
        </p>

        {imageUrl ? (
          <div className="relative mx-auto aspect-square w-full max-w-[200px] overflow-hidden rounded-lg bg-elix-green/50">
            <Image
              src={imageUrl}
              alt=""
              fill
              className="object-contain p-2"
              sizes="200px"
              unoptimized={imageUnoptimized}
            />
          </div>
        ) : null}

        {perfume.accordBars.length > 0 ? (
          <div className="mt-2">
            <h3 className="mb-2 text-xs font-semibold tracking-[0.2em] text-elix-gold uppercase">
              Acordes principales
            </h3>
            <ul className="flex flex-col gap-2">
              {perfume.accordBars.map((bar) => (
                <li key={bar.name} className="flex flex-col gap-1">
                  <div className="flex justify-between text-xs text-elix-bone/90">
                    <span>{bar.name}</span>
                  </div>
                  <div className="h-7 w-full overflow-hidden rounded-md bg-elix-green/80">
                    <div
                      className="flex h-full min-w-0 items-center justify-center px-2 text-center text-xs font-medium text-white"
                      style={{
                        width: `${bar.widthPct}%`,
                        backgroundColor: bar.hex,
                      }}
                    >
                      <span className="truncate drop-shadow-sm">{bar.name}</span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        ) : null}

        {pyramidSections.length > 0 ? (
          <div className="mt-2 border-t border-elix-gold/15 pt-3">
            <button
              type="button"
              onClick={() => setPyramidOpen((v) => !v)}
              className="flex w-full items-center justify-center gap-2 text-sm font-medium tracking-wide text-elix-gold"
            >
              {pyramidOpen ? "Ocultar pirámide olfativa" : "Ver pirámide olfativa"}
              <span aria-hidden className="text-xs">
                {pyramidOpen ? "▲" : "▼"}
              </span>
            </button>
            {pyramidOpen ? (
              <div className="mt-4 space-y-4">
                {pyramidSections.map((section) => (
                  <div key={section.key}>
                    <p className="mb-2 text-xs font-semibold tracking-wider text-elix-gold/90 uppercase">
                      {section.label}
                    </p>
                    <ul className="flex flex-wrap gap-2">
                      {section.notes.map((n) => (
                        <li
                          key={`${section.key}-${n.name}`}
                          className="rounded-full border border-elix-bone/25 bg-elix-green/60 px-3 py-1 text-sm text-elix-bone"
                        >
                          {n.name}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            ) : null}
          </div>
        ) : null}

        <div className="mt-auto flex flex-col gap-4 border-t border-elix-gold/15 pt-4 sm:flex-row sm:items-end sm:justify-between">
          <p className="font-display text-lg text-elix-gold">
            ${perfume.price.toFixed(0)} / {perfume.size_ml}ml
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center rounded border border-elix-gold/40">
              <button
                type="button"
                aria-label="Menos"
                className="px-3 py-2 text-elix-gold hover:bg-elix-gold/10"
                onClick={() => setQty((q) => Math.max(1, q - 1))}
              >
                −
              </button>
              <span className="min-w-8 text-center text-sm tabular-nums">
                {qty}
              </span>
              <button
                type="button"
                aria-label="Más"
                className="px-3 py-2 text-elix-gold hover:bg-elix-gold/10"
                onClick={() => setQty((q) => q + 1)}
              >
                +
              </button>
            </div>
            <button
              type="button"
              onClick={handleAdd}
              className="rounded border border-elix-gold px-5 py-2 text-sm font-medium tracking-wide text-elix-gold uppercase transition-colors hover:bg-elix-gold/10"
            >
              Añadir al carrito
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
