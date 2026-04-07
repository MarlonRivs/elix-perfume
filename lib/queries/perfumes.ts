import type { CatalogPerfume, PerfumeRow } from "@/lib/types/database";
import { createAdminClient } from "@/lib/supabase/admin";
import { createClient } from "@/lib/supabase/server";

function normalizeLevel(level: string): string {
  const k = level.toLowerCase().replace(/\s+/g, "_");
  if (k.includes("top") || k.includes("salida")) return "top";
  if (k.includes("heart") || k.includes("corazon") || k.includes("medio")) return "heart";
  if (k.includes("base") || k.includes("fondo")) return "base";
  return k;
}

function buildCatalogPerfume(row: PerfumeRow): CatalogPerfume {
  const pyramids = row.perfume_note_pyramids ?? [];
  const tagStrength = new Map<
    number,
    { name: string; hex: string; order: number }
  >();

  for (const p of pyramids) {
    const t = p.tone_tags;
    if (!t?.id) continue;
    const order = p.sort_order ?? 0;
    const prev = tagStrength.get(t.id);
    if (!prev || order > prev.order) {
      tagStrength.set(t.id, {
        name: t.name,
        hex: t.hex_color?.trim() || "#D4AF37",
        order,
      });
    }
  }

  const orders = [...tagStrength.values()].map((v) => v.order);
  const maxOrder = Math.max(1, ...orders);

  const accordBars = [...tagStrength.values()].map((v) => ({
    name: v.name,
    hex: v.hex,
    widthPct: Math.max(12, Math.round((v.order / maxOrder) * 100)),
  }));

  const pyramidByLevel: Record<string, { name: string; hex: string | null }[]> = {
    top: [],
    heart: [],
    base: [],
  };

  for (const p of pyramids) {
    const t = p.tone_tags;
    if (!t?.name) continue;
    const bucket = normalizeLevel(String(p.pyramid_level));
    const key = ["top", "heart", "base"].includes(bucket) ? bucket : "heart";
    pyramidByLevel[key].push({
      name: t.name,
      hex: t.hex_color,
    });
  }

  return { ...row, accordBars, pyramidByLevel };
}

export { pyramidSectionLabel } from "@/lib/perfume-pyramid";

export async function getCatalogPerfumes(): Promise<CatalogPerfume[]> {
  if (
    !process.env.NEXT_PUBLIC_SUPABASE_URL ||
    !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  ) {
    console.warn("Supabase env not configured; catalog empty.");
    return [];
  }
  const admin = createAdminClient();
  const supabase = admin ?? (await createClient());
  const { data, error } = await supabase
    .from("perfumes")
    .select(
      `
      id,
      reference_perfume_id,
      name,
      description,
      price,
      size_ml,
      is_active,
      gender,
      reference_perfumes (
        id,
        brand_id,
        name,
        description,
        brands (
          id,
          name
        )
      ),
      perfume_images (
        id,
        url,
        perfumes_id
      ),
      perfume_note_pyramids (
        id,
        perfume_id,
        sort_order,
        pyramid_level,
        note_tags_id,
        tone_tags (
          id,
          name,
          hex_color
        )
      )
    `,
    )
    .eq("is_active", true)
    .order("name");

  if (error) {
    console.error("getCatalogPerfumes", error.message);
    return [];
  }

  const rows = (data ?? []) as unknown as PerfumeRow[];
  return rows.map(buildCatalogPerfume);
}
