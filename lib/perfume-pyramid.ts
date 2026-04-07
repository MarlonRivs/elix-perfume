const PYRAMID_LABELS: Record<string, string> = {
  top: "Notas de Salida",
  heart: "Notas de Corazón",
  base: "Notas de Fondo",
  salida: "Notas de Salida",
  corazon: "Notas de Corazón",
  fondo: "Notas de Fondo",
};

export function pyramidSectionLabel(levelKey: string): string {
  return PYRAMID_LABELS[levelKey] ?? levelKey;
}
