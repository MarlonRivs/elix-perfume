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

export function PerfumeShowcaseCard({ perfume }: Props) {
  const primaryImage = perfume.perfume_images?.[0]?.url ?? null;
  const secondaryImage = perfume.perfume_images?.[1]?.url ?? null;
  const reference = perfume.reference_perfumes;
  const inspiredBy = `${reference?.name ?? "Referencia"} - ${reference?.brands?.name ?? "Marca"}`;

  return (
    <article className="relative grid overflow-visible rounded-xl bg-transparent lg:grid-cols-[1.25fr_1fr] mb-12">
      <div className="relative min-h-[320px] bg-elix-green/60">
        {primaryImage ? (
          <Image
            src={primaryImage}
            alt={perfume.name}
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 60vw"
            unoptimized={isUnoptimizedImage(primaryImage)}
          />
        ) : (
          <div className="flex h-full items-center justify-center text-elix-bone/70">
            Sin imagen principal
          </div>
        )}
      </div>

      <div className="relative flex min-h-[320px] flex-col justify-between border border-white/70 bg-transparent px-6 py-6 text-elix-bone lg:pr-20">
        <div>
          <h3 className="font-display text-3xl leading-tight">{perfume.name}</h3>
          <p className="mt-2 text-sm font-medium text-elix-bone/85">{inspiredBy}</p>
          <p className="mt-5 text-lg leading-relaxed text-elix-bone/90">
            {perfume.description ?? "Fragancia premium con excelente fijacion y personalidad propia."}
          </p>
        </div>

        <div className="mt-8 border-t border-white/60 pt-5">
          <p className="font-display text-2xl text-elix-bone">
            ${perfume.price.toFixed(0)}
            <span className="ml-2 text-base text-elix-bone/75">/ {perfume.size_ml}ml</span>
          </p>
          <Link
            href="/perfumes"
            className="mt-4 inline-flex border border-white/80 px-6 py-2 text-sm font-medium tracking-[0.08em] uppercase transition-colors hover:bg-white/15"
          >
            Ver producto
          </Link>
        </div>
      </div>

      <div className="pointer-events-none absolute -right-32 -bottom-23 hidden h-78 w-68 overflow-visible lg:block">
        {secondaryImage ? (
          <Image
            src={secondaryImage}
            alt={`${perfume.name} detalle`}
            fill
            className="object-contain drop-shadow-xl"
            sizes="96px"
            unoptimized={isUnoptimizedImage(secondaryImage)}
          />
        ) : (
          <div className="flex h-full items-center justify-center text-center text-xs text-elix-green/60">
            Sin segunda imagen
          </div>
        )}
      </div>
    </article>
  );
}
