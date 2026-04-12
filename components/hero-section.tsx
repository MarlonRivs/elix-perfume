import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Sparkles, ShieldCheck, Zap } from "lucide-react";

export function HeroSection() {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden bg-elix-green pt-20">
      {/* Background with subtle animation and depth */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(212,175,55,0.1),transparent_70%)]" />
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-40 mix-blend-overlay">
          <Image
            src="/assets/images/jean-paul.png"
            alt=""
            width={1200}
            height={1200}
            className="h-full w-auto object-contain blur-[2px]"
            priority
            unoptimized
          />
        </div>
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="text-left space-y-8">
            <div className="inline-flex items-center gap-2 rounded-full border border-elix-gold/30 bg-elix-gold/10 px-4 py-1 text-[10px] font-bold tracking-[0.2em] text-elix-gold uppercase">
              <Sparkles className="w-3 h-3" />
              <span>Alta Perfumería a tu alcance</span>
            </div>
            
            <h1 className="font-display text-5xl leading-[1.1] sm:text-7xl md:text-8xl">
              <span className="block text-elix-bone">Redefiniendo</span>
              <span className="block text-elix-gold italic">el Lujo</span>
            </h1>

            <p className="max-w-xl text-lg leading-relaxed text-elix-bone/80 sm:text-xl font-light">
              Experimenta la sofisticación de las casas más icónicas del mundo. 
              Nuestros contratipos premium capturan la esencia pura con una 
              fijación excepcional.
            </p>

            <div className="flex flex-wrap gap-4 pt-4">
              <Link
                href="/perfumes"
                className="group flex items-center gap-3 rounded-full bg-elix-gold px-8 py-4 text-sm font-bold tracking-[0.15em] text-elix-green uppercase transition-all hover:scale-105 active:scale-95"
              >
                <span>Explorar Catálogo</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                href="/nosotros"
                className="rounded-full border border-elix-gold/30 bg-transparent px-8 py-4 text-sm font-bold tracking-[0.15em] text-elix-gold uppercase transition-all hover:bg-elix-gold/10"
              >
                Nuestra Historia
              </Link>
            </div>

            {/* Trust badges */}
            <div className="grid grid-cols-3 gap-6 pt-12 border-t border-elix-gold/10">
              <div className="space-y-1">
                <ShieldCheck className="w-5 h-5 text-elix-gold/60" />
                <p className="text-[10px] font-bold text-elix-bone/60 uppercase tracking-widest">Garantía de Calidad</p>
              </div>
              <div className="space-y-1">
                <Zap className="w-5 h-5 text-elix-gold/60" />
                <p className="text-[10px] font-bold text-elix-bone/60 uppercase tracking-widest">Larga Duración</p>
              </div>
              <div className="space-y-1">
                <Sparkles className="w-5 h-5 text-elix-gold/60" />
                <p className="text-[10px] font-bold text-elix-bone/60 uppercase tracking-widest">Esencias Puras</p>
              </div>
            </div>
          </div>

          <div className="hidden lg:block relative">
            <div className="relative z-10 animate-float">
              <Image
                src="/assets/images/jean-paul.png"
                alt="Elix Fragrance"
                width={800}
                height={1000}
                className="drop-shadow-[0_35px_35px_rgba(0,0,0,0.6)]"
                priority
                unoptimized
              />
            </div>
            {/* Decorative gold ring */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] rounded-full border border-elix-gold/5 pointer-events-none" />
          </div>
        </div>
      </div>
    </section>
  );
}
