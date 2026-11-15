// Real product photography for the material comparison cards (see public/materials/).
export const MATERIAL_IMAGES: Record<"styrofoam" | "graphite" | "mineralWool", string> = {
  styrofoam: "/materials/styrofoam.jpg",
  graphite: "/materials/graphite.jpg",
  mineralWool: "/materials/mineral-wool.webp",
};

// Legacy placeholder swatch + tint system, kept only because unused legacy components
// (MaterialLineup.tsx, MaterialSpinHero.tsx) still import it. The live materials card
// (MaterialsInfoSection.tsx) uses MATERIAL_IMAGES above instead.
export const MATERIAL_BASE_SRC = "https://picsum.photos/seed/maxfasadpro-swatch-01/1000/1200";
export const FACADE_BASE_SRC = "https://picsum.photos/seed/maxfasadpro-facade-01/1600/1200";
export const HERO_BUILDING_SRC = "https://picsum.photos/seed/maxfasadpro-hero-building/1920/1080";

export type MaterialTintKey = "styrofoam" | "graphite" | "mineralWool";

interface TintTreatment {
  baseFilter: string;
  overlayColor: string | null;
  overlayBlend: React.CSSProperties["mixBlendMode"];
  overlayOpacity: number;
}

export const MATERIAL_TINTS: Record<MaterialTintKey, TintTreatment> = {
  styrofoam: {
    baseFilter: "grayscale(1) brightness(1.3) contrast(0.92)",
    overlayColor: "#F9FAFB",
    overlayBlend: "screen",
    overlayOpacity: 0.25,
  },
  graphite: {
    baseFilter: "grayscale(1) brightness(1.02) contrast(1.08)",
    overlayColor: "#FF7A33",
    overlayBlend: "color",
    overlayOpacity: 1,
  },
  mineralWool: {
    baseFilter: "grayscale(1) brightness(0.5) contrast(1.2)",
    overlayColor: "#1A1A1A",
    overlayBlend: "multiply",
    overlayOpacity: 0.9,
  },
};

export type FacadeStageKey = "cold" | "installing" | "finished";

export const FACADE_TINTS: Record<FacadeStageKey, TintTreatment> = {
  cold: {
    baseFilter: "grayscale(0.85) contrast(1.1) brightness(0.8)",
    overlayColor: "#7C8894",
    overlayBlend: "multiply",
    overlayOpacity: 0.35,
  },
  installing: {
    baseFilter: "grayscale(0.4) contrast(1.05) brightness(0.95)",
    overlayColor: "#F9FAFB",
    overlayBlend: "overlay",
    overlayOpacity: 0.15,
  },
  finished: {
    baseFilter: "grayscale(0) contrast(1.12) brightness(1.05) saturate(1.15)",
    overlayColor: "#FF7A33",
    overlayBlend: "overlay",
    overlayOpacity: 0.16,
  },
};
