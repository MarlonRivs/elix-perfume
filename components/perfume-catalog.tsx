"use client";

import { useState, useMemo } from "react";
import { ProductCard } from "@/components/product-card";
import type { CatalogPerfume } from "@/lib/types/database";

type Props = {
  initialPerfumes: CatalogPerfume[];
};

export function PerfumeCatalog({ initialPerfumes }: Props) {
  const [search, setSearch] = useState("");
  const [selectedGender, setSelectedGender] = useState<string>("all");
  const [selectedTopNote, setSelectedTopNote] = useState<string>("all");
  const [selectedHeartNote, setSelectedHeartNote] = useState<string>("all");
  const [selectedBaseNote, setSelectedBaseNote] = useState<string>("all");

  const genders = useMemo(() => {
    const g = new Set<string>();
    initialPerfumes.forEach((p) => {
      if (p.gender) g.add(p.gender);
    });
    return Array.from(g).sort();
  }, [initialPerfumes]);

  const topNotes = useMemo(() => {
    const n = new Set<string>();
    initialPerfumes.forEach((p) => {
      p.pyramidByLevel.top?.forEach((note) => n.add(note.name));
    });
    return Array.from(n).sort();
  }, [initialPerfumes]);

  const heartNotes = useMemo(() => {
    const n = new Set<string>();
    initialPerfumes.forEach((p) => {
      p.pyramidByLevel.heart?.forEach((note) => n.add(note.name));
    });
    return Array.from(n).sort();
  }, [initialPerfumes]);

  const baseNotes = useMemo(() => {
    const n = new Set<string>();
    initialPerfumes.forEach((p) => {
      p.pyramidByLevel.base?.forEach((note) => n.add(note.name));
    });
    return Array.from(n).sort();
  }, [initialPerfumes]);

  const filteredPerfumes = useMemo(() => {
    return initialPerfumes.filter((p) => {
      const matchesSearch =
        p.name.toLowerCase().includes(search.toLowerCase()) ||
        p.reference_perfumes?.name.toLowerCase().includes(search.toLowerCase()) ||
        p.reference_perfumes?.brands?.name.toLowerCase().includes(search.toLowerCase());

      const matchesGender = selectedGender === "all" || p.gender === selectedGender;
      
      const matchesTop =
        selectedTopNote === "all" ||
        p.pyramidByLevel.top?.some((n) => n.name === selectedTopNote);

      const matchesHeart =
        selectedHeartNote === "all" ||
        p.pyramidByLevel.heart?.some((n) => n.name === selectedHeartNote);

      const matchesBase =
        selectedBaseNote === "all" ||
        p.pyramidByLevel.base?.some((n) => n.name === selectedBaseNote);

      return matchesSearch && matchesGender && matchesTop && matchesHeart && matchesBase;
    });
  }, [initialPerfumes, search, selectedGender, selectedTopNote, selectedHeartNote, selectedBaseNote]);

  return (
    <div className="mt-8 space-y-8">
      {/* Filters Section */}
      <div className="grid grid-cols-1 gap-6 rounded-2xl border border-elix-gold/20 bg-elix-card/40 p-8 backdrop-blur-sm sm:grid-cols-2 lg:grid-cols-5">
        <div className="flex flex-col gap-2">
          <label className="text-[10px] font-bold tracking-[0.2em] text-elix-gold/70 uppercase">
            Buscar
          </label>
          <div className="relative">
            <input
              type="text"
              placeholder="Nombre, marca..."
              className="w-full rounded-lg border border-elix-gold/20 bg-elix-green/30 px-4 py-2.5 text-sm text-elix-bone placeholder:text-elix-bone/30 outline-none transition-all focus:border-elix-gold/50 focus:bg-elix-green/50"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        {[
          { label: "Género", value: selectedGender, setter: setSelectedGender, options: genders, allLabel: "Todos" },
          { label: "Salida", value: selectedTopNote, setter: setSelectedTopNote, options: topNotes, allLabel: "Cualquiera" },
          { label: "Corazón", value: selectedHeartNote, setter: setSelectedHeartNote, options: heartNotes, allLabel: "Cualquiera" },
          { label: "Fondo", value: selectedBaseNote, setter: setSelectedBaseNote, options: baseNotes, allLabel: "Cualquiera" },
        ].map((filter) => (
          <div key={filter.label} className="flex flex-col gap-2">
            <label className="text-[10px] font-bold tracking-[0.2em] text-elix-gold/70 uppercase">
              {filter.label}
            </label>
            <div className="relative group">
              <select
                className="w-full appearance-none rounded-lg border border-elix-gold/20 bg-elix-green/30 px-4 py-2.5 text-sm text-elix-bone outline-none transition-all focus:border-elix-gold/50 focus:bg-elix-green/50 group-hover:border-elix-gold/30 cursor-pointer"
                value={filter.value}
                onChange={(e) => filter.setter(e.target.value)}
              >
                <option value="all" className="bg-elix-green text-elix-bone">{filter.allLabel}</option>
                {filter.options.map((opt) => (
                  <option key={opt} value={opt} className="bg-elix-green text-elix-bone">
                    {opt}
                  </option>
                ))}
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-elix-gold/50 group-hover:text-elix-gold/80 transition-colors">
                <svg className="h-4 w-4 fill-current" viewBox="0 0 20 20">
                  <path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" />
                </svg>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Results Grid */}
      {filteredPerfumes.length === 0 ? (
        <p className="mt-12 text-center text-elix-bone/75">
          No se encontraron perfumes que coincidan con los filtros.
        </p>
      ) : (
        <div className="mt-12 grid grid-cols-2 gap-4 sm:gap-8 lg:grid-cols-2">
          {filteredPerfumes.map((perfume) => (
            <ProductCard 
              key={perfume.id} 
              perfume={perfume} 
              allPerfumes={initialPerfumes} 
            />
          ))}
        </div>
      )}
    </div>
  );
}
