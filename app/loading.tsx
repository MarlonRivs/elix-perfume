import Image from "next/image";

export default function Loading() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-6 bg-elix-green text-elix-gold">
      <div className="relative h-20 w-20 animate-pulse">
        <Image
          src="/assets/images/elix.svg"
          alt="Cargando Elix"
          fill
          sizes="80px"
          priority
        />
      </div>
      <div className="flex items-center gap-3">
        <span className="h-2 w-2 animate-bounce rounded-full bg-elix-gold [animation-delay:-0.2s]" />
        <span className="h-2 w-2 animate-bounce rounded-full bg-elix-gold [animation-delay:-0.1s]" />
        <span className="h-2 w-2 animate-bounce rounded-full bg-elix-gold" />
      </div>
      <p className="font-display text-xl tracking-wide">Cargando catálogo</p>
    </div>
  );
}
