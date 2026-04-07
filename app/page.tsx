import { HeroSection } from "@/components/hero-section";
import Link from "next/link";
import { PerfumeShowcaseCard } from "@/components/perfume-showcase-card";
import { getCatalogPerfumes } from "@/lib/queries/perfumes";

export default async function Home() {
  const perfumes = await getCatalogPerfumes();
  const featuredPerfumes = perfumes.slice(0, 3);

  return (
    <>
      <HeroSection />

      <section
        id="catalogo"
        className="scroll-mt-24 border-t border-elix-gold/15 bg-elix-green py-16 sm:py-20"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className="font-display text-center text-3xl text-elix-gold sm:text-4xl">
            Destacados
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-center text-elix-bone/90">
            Una selección inicial de tres contratipos premium.
          </p>
          {featuredPerfumes.length === 0 ? (
            <p className="mt-12 text-center text-elix-bone/75">
              No hay productos activos o falta configurar Supabase. Revisa las
              variables de entorno y los datos en la base.
            </p>
          ) : (
            <div className="mt-12 flex flex-col gap-10">
              {featuredPerfumes.map((p) => (
                <PerfumeShowcaseCard key={p.id} perfume={p} />
              ))}
            </div>
          )}
          <div className="mt-10 text-center">
            <Link
              href="/perfumes"
              className="inline-flex border border-elix-gold px-8 py-3 text-sm font-medium tracking-[0.15em] text-elix-gold uppercase transition-colors hover:bg-elix-gold/10"
            >
              Ver catálogo completo
            </Link>
          </div>
        </div>
      </section>

      <section
        id="nosotros"
        className="scroll-mt-24 border-t border-elix-gold/15 bg-elix-card/40 py-16 sm:py-20"
      >
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
          <h2 className="font-display text-3xl text-elix-gold sm:text-4xl">
            Nosotros
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-elix-bone/95">
            Elix nace de la pasión por las fragancias de alta gama y la
            convicción de que la excelencia olfativa puede estar al alcance de
            quienes valoran la autenticidad y el detalle.
          </p>
        </div>
      </section>
    </>
  );
}
