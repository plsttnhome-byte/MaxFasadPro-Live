export type MaterialId = "styrofoam" | "graphite" | "mineralWool";
export type Thickness = 50 | 100 | 150 | 200;

// Cross-section signal: dispatched by "Розрахувати цей матеріал" buttons (e.g. in
// MaterialsInfoSection) and picked up by the Calculator to pre-select a material.
export const SELECT_MATERIAL_EVENT = "maxfasadpro:select-material";

export interface MaterialInfo {
  id: MaterialId;
  name: string;
  shortName: string;
}

export const MATERIALS: MaterialInfo[] = [
  { id: "styrofoam", name: "Пінопласт (ПСБ-С)", shortName: "Пінопласт" },
  { id: "graphite", name: "Графітний пінопласт (NeoPor)", shortName: "Графіт" },
  { id: "mineralWool", name: "Мінеральна вата", shortName: "Мінвата" },
];

export const THICKNESSES: Thickness[] = [50, 100, 150, 200];

export const PRICE_TABLE: Record<MaterialId, Record<Thickness, number>> = {
  styrofoam: { 50: 1500, 100: 1750, 150: 2000, 200: 2300 },
  graphite: { 50: 1700, 100: 1950, 150: 2250, 200: 2600 },
  mineralWool: { 50: 2100, 100: 2400, 150: 2800, 200: 3200 },
};

export const AREA_MIN = 1;
export const AREA_MAX = 600;
// Manual number-input entry is allowed to go higher than the slider's own
// range — the slider caps at AREA_MAX, but typing a value directly can go
// up to AREA_INPUT_MAX before it gets clamped on blur.
export const AREA_INPUT_MAX = 1000;
export const AREA_DEFAULT = 120;

export function pricePerM2(material: MaterialId, thickness: Thickness): number {
  return PRICE_TABLE[material][thickness];
}

export function calculateTotal(material: MaterialId, thickness: Thickness, area: number): number {
  return pricePerM2(material, thickness) * area;
}

export function formatUAH(value: number): string {
  return new Intl.NumberFormat("uk-UA", { maximumFractionDigits: 0 }).format(Math.round(value));
}
