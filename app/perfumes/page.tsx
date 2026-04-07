import { ProductCard } from "@/components/product-card";
import { getCatalogPerfumes } from "@/lib/queries/perfumes";

export default async function PerfumesPage() {
  const perfumes = await getCatalogPerfumes();

  return (
    <section className="border-t border-elix-gold/15 bg-elix-green pt-28 pb-16 sm:pt-32 sm:pb-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <h1 className="font-display text-center text-4xl text-elix-gold sm:text-5xl">
          Catálogo completo
        </h1>
        <p className="mx-auto mt-3 max-w-3xl text-center text-lg text-elix-bone/90">
          Explora todos los contratipos disponibles y agrega los que te interesen
          al carrito para solicitar tu consulta.
        </p>

        {perfumes.length === 0 ? (
          <p className="mt-12 text-center text-elix-bone/75">
            No hay productos activos o falta configurar Supabase. Revisa las
            variables de entorno y los datos en la base.
          </p>
        ) : (
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {perfumes.map((perfume) => (
              <ProductCard key={perfume.id} perfume={perfume} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
