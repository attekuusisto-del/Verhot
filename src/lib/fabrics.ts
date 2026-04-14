import type { FabricOption } from "@/store/configuratorStore";

// Static fabric catalogue — replace with API/CMS in production
export const FABRICS: FabricOption[] = [
  { id: "linen-natural",   name: "Luonnonpellava",     colorHex: "#d4b483", pattern: "textured", pricePerM2: 38 },
  { id: "linen-ash",       name: "Tuhkapellava",        colorHex: "#b0a99a", pattern: "textured", pricePerM2: 38 },
  { id: "velvet-midnight", name: "Yösametti",           colorHex: "#1e2130", pattern: "plain",    pricePerM2: 62 },
  { id: "velvet-forest",   name: "Metsäsametti",        colorHex: "#3a5a3e", pattern: "plain",    pricePerM2: 62 },
  { id: "cotton-white",    name: "Valkoinen puuvilla",  colorHex: "#f8f5ef", pattern: "plain",    pricePerM2: 28 },
  { id: "cotton-ivory",    name: "Norsunluupuuvilla",   colorHex: "#ede8db", pattern: "plain",    pricePerM2: 28 },
  { id: "stripe-sand",     name: "Hiekkaraidallinen",   colorHex: "#c8b89a", pattern: "striped",  pricePerM2: 44 },
  { id: "stripe-charcoal", name: "Tummanharmaa raita",  colorHex: "#4a4a4a", pattern: "striped",  pricePerM2: 44 },
  { id: "sheer-white",     name: "Vaalea tyll",         colorHex: "#f0ece4", pattern: "plain",    pricePerM2: 22 },
  { id: "sheer-grey",      name: "Harmaatyll",          colorHex: "#c8c4bc", pattern: "plain",    pricePerM2: 22 },
  { id: "blackout-stone",  name: "Kivipimennys",        colorHex: "#8e8880", pattern: "plain",    pricePerM2: 55 },
  { id: "blackout-charcoal","name": "Hiilipimennys",    colorHex: "#2e2b27", pattern: "plain",    pricePerM2: 55 },
];
