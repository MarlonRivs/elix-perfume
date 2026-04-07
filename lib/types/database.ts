export type PyramidLevel = string;

export type ToneTagRow = {
  id: number;
  name: string;
  hex_color: string | null;
};

export type PerfumeNotePyramidRow = {
  id: number;
  perfume_id: number;
  sort_order: number | null;
  pyramid_level: PyramidLevel;
  note_tags_id: number | null;
  tone_tags: ToneTagRow | null;
};

export type BrandRow = {
  id: number;
  name: string;
};

export type ReferencePerfumeRow = {
  id: number;
  brand_id: number;
  name: string;
  description: string | null;
  brands: BrandRow | null;
};

export type PerfumeImageRow = {
  id: number;
  url: string;
  perfumes_id: number;
};

export type PerfumeRow = {
  id: number;
  reference_perfume_id: number;
  name: string;
  description: string | null;
  price: number;
  size_ml: number;
  is_active: boolean;
  gender: string | null;
  reference_perfumes: ReferencePerfumeRow | null;
  perfume_images: PerfumeImageRow[] | null;
  perfume_note_pyramids: PerfumeNotePyramidRow[] | null;
};

export type CatalogPerfume = PerfumeRow & {
  accordBars: { name: string; hex: string; widthPct: number }[];
  pyramidByLevel: Record<string, { name: string; hex: string | null }[]>;
};
