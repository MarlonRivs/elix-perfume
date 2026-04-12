import { HeroSection } from "@/components/hero-section";
import Link from "next/link";
import { PerfumeShowcaseCard } from "@/components/perfume-showcase-card";
import { getCatalogPerfumes } from "@/lib/queries/perfumes";
import { ArrowRight, Star, Quote, Award, Globe } from "lucide-react";

export default async function Home() {
  const perfumes = await getCatalogPerfumes();
  const featuredPerfumes = perfumes.slice(0, 3);

  return (
    <>
      <HeroSection />

      {/* Philosophy Section */}
      <section className="bg-elix-green py-24 sm:py-32 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-elix-gold/20 to-transparent" />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-16">
            <div className="space-y-4">
              <Award className="w-8 h-8 text-elix-gold" />
              <h3 className="font-display text-2xl text-elix-bone">Calidad Artesanal</h3>
              <p className="text-elix-bone/60 leading-relaxed font-light">
                Cada gota es el resultado de un proceso meticuloso de selección de aceites esenciales puros.
              </p>
            </div>
            <div className="space-y-4">
              <Star className="w-8 h-8 text-elix-gold" />
              <h3 className="font-display text-2xl text-elix-bone">Inspiración Icónica</h3>
              <p className="text-elix-bone/60 leading-relaxed font-light">
                Recreamos fielmente las pirámides olfativas de las fragancias más deseadas del mundo.
              </p>
            </div>
            <div className="space-y-4">
              <Globe className="w-8 h-8 text-elix-gold" />
              <h3 className="font-display text-2xl text-elix-bone">Lujo Sostenible</h3>
              <p className="text-elix-bone/60 leading-relaxed font-light">
                Unimos la sofisticación con prácticas responsables, ofreciendo lujo sin excesos.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Section (Maintained as requested) */}
      <section
        id="catalogo"
        className="scroll-mt-24 border-t border-elix-gold/15 bg-elix-green py-16 sm:py-32"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col items-center mb-16 space-y-4">
            <span className="text-[10px] font-bold tracking-[0.3em] text-elix-gold uppercase">La Selección</span>
            <h2 className="font-display text-center text-4xl text-elix-gold sm:text-6xl">
              Destacados
            </h2>
            <div className="w-24 h-px bg-elix-gold/30" />
          </div>

          {featuredPerfumes.length === 0 ? (
            <p className="mt-12 text-center text-elix-bone/75">
              No hay productos activos o falta configurar Supabase.
            </p>
          ) : (
            <div className="flex flex-col gap-16">
              {featuredPerfumes.map((p) => (
                <PerfumeShowcaseCard key={p.id} perfume={p} />
              ))}
            </div>
          )}
          <div className="mt-20 text-center">
            <Link
              href="/perfumes"
              className="group inline-flex items-center gap-4 border border-elix-gold px-12 py-4 text-sm font-bold tracking-[0.15em] text-elix-gold uppercase transition-all hover:bg-elix-gold hover:text-elix-green"
            >
              <span>Explorar catálogo completo</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonial / Mood Section */}
      <section className="py-32 bg-elix-card/30 border-t border-elix-gold/10 relative">
        <div className="mx-auto max-w-4xl px-4 text-center space-y-12">
          <Quote className="w-12 h-12 text-elix-gold/30 mx-auto" />
          <h2 className="font-display text-3xl sm:text-5xl text-elix-bone italic leading-snug">
            "Un perfume es el accesorio invisible que anuncia tu llegada y prolonga tu partida."
          </h2>
          <div className="flex flex-col items-center space-y-2">
            <div className="w-12 h-px bg-elix-gold" />
            <span className="text-xs tracking-[0.3em] text-elix-gold uppercase font-bold">Inspiración Elix</span>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="bg-elix-green py-24 sm:py-32 border-t border-elix-gold/10 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,rgba(212,175,55,0.05),transparent_60%)]" />
        <div className="mx-auto max-w-5xl px-4 text-center space-y-8 relative z-10">
          <h2 className="font-display text-4xl sm:text-7xl text-elix-gold leading-tight">¿Listo para encontrar tu esencia?</h2>
          <p className="text-elix-bone/60 text-lg max-w-2xl mx-auto font-light sm:text-xl">
            Únete a nuestra comunidad y descubre por qué miles de personas han hecho de Elix su elección personal de lujo.
          </p>
          <div className="pt-8">
            <Link
              href="/perfumes"
              className="bg-elix-gold text-elix-green px-12 py-5 rounded-full text-sm font-bold tracking-[0.2em] uppercase transition-all hover:scale-105 hover:bg-elix-bone active:scale-95 shadow-[0_0_40px_rgba(212,175,55,0.2)]"
            >
              Comprar Ahora
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
