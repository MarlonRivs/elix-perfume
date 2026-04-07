import Image from "next/image";

export function HeroSection() {
  return (
    <section className="relative flex min-h-[85vh] items-center justify-center overflow-hidden bg-elix-green pt-28 pb-16">
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-90">
        <Image
          src="/assets/images/jean-paul.png"
          alt=""
          width={2000}
          height={2000}
          className="max-h-[min(100vh,1500px)] w-auto object-contain"
          priority
          unoptimized
        />
      </div>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-elix-green/90 via-elix-green/70 to-elix-green" />

      <div className="relative z-10 mx-auto max-w-3xl px-4 text-center">
        <p className="mb-4 text-xs font-medium tracking-[0.35em] text-elix-gold uppercase sm:text-sm">
          Contratipos premium
        </p>
        <h1 className="font-display text-4xl leading-tight sm:text-5xl md:text-6xl">
          <span className="text-elix-bone">Tu esencia, </span>
          <span className="text-elix-gold">tu identidad</span>
        </h1>
        <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-elix-bone/95 sm:text-xl">
          Fragancias inspiradas en las marcas más exclusivas del mundo. La misma
          experiencia olfativa, a tu alcance.
        </p>
        <a
          href="#catalogo"
          className="mt-10 inline-block border border-elix-gold px-8 py-3 text-sm font-medium tracking-[0.2em] text-elix-gold uppercase transition-colors hover:bg-elix-gold/10"
        >
          Explorar catálogo
        </a>
      </div>
    </section>
  );
}
