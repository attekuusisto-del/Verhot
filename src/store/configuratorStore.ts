import { create } from "zustand";

// ── Types ────────────────────────────────────────────────────────────────────

export type CurtainType = "verhot" | "rullakaihtimet" | "pimennysverhot" | "laskoskaihtimet";
export type FabricId = string;

export interface Dimensions {
  width: number;   // cm
  height: number;  // cm
}

export interface FabricOption {
  id: FabricId;
  name: string;
  colorHex: string;
  pattern: "plain" | "textured" | "striped";
  pricePerM2: number; // EUR
  imageUrl?: string;
}

export interface ContactInfo {
  name: string;
  email: string;
  phone?: string;
  message?: string;
}

export interface ConfiguratorState {
  // Step tracking
  currentStep: number;
  completedSteps: number[];

  // Configuration
  curtainType: CurtainType | null;
  dimensions: Dimensions;
  fabricId: FabricId | null;
  hanging: "track" | "rod" | "wall" | null;
  lining: "none" | "light" | "blackout" | null;
  contactInfo: ContactInfo;

  // Derived
  estimatedPrice: number | null;

  // Actions
  setStep: (step: number) => void;
  markStepComplete: (step: number) => void;
  setCurtainType: (type: CurtainType) => void;
  setDimensions: (dims: Partial<Dimensions>) => void;
  setFabricId: (id: FabricId) => void;
  setHanging: (h: ConfiguratorState["hanging"]) => void;
  setLining: (l: ConfiguratorState["lining"]) => void;
  setContactInfo: (info: Partial<ContactInfo>) => void;
  computePrice: (fabrics: FabricOption[]) => void;
  reset: () => void;
}

// ── Initial state ─────────────────────────────────────────────────────────────

const initialState = {
  currentStep: 0,
  completedSteps: [] as number[],
  curtainType: null,
  dimensions: { width: 120, height: 220 },
  fabricId: null,
  hanging: null,
  lining: null,
  contactInfo: { name: "", email: "", phone: "", message: "" },
  estimatedPrice: null,
};

// ── Store ─────────────────────────────────────────────────────────────────────

export const useConfiguratorStore = create<ConfiguratorState>((set, get) => ({
  ...initialState,

  setStep: (step) => set({ currentStep: step }),

  markStepComplete: (step) =>
    set((s) => ({
      completedSteps: s.completedSteps.includes(step)
        ? s.completedSteps
        : [...s.completedSteps, step],
    })),

  setCurtainType: (type) => set({ curtainType: type }),

  setDimensions: (dims) =>
    set((s) => ({ dimensions: { ...s.dimensions, ...dims } })),

  setFabricId: (id) => set({ fabricId: id }),

  setHanging: (h) => set({ hanging: h }),

  setLining: (l) => set({ lining: l }),

  setContactInfo: (info) =>
    set((s) => ({ contactInfo: { ...s.contactInfo, ...info } })),

  computePrice: (fabrics) => {
    const { dimensions, fabricId, lining } = get();
    const fabric = fabrics.find((f) => f.id === fabricId);
    if (!fabric) return;

    const area = (dimensions.width / 100) * (dimensions.height / 100);
    // Base: fabric cost × area × fullness factor (1.5)
    let price = fabric.pricePerM2 * area * 1.5;
    // Lining surcharge
    if (lining === "light") price += 15;
    if (lining === "blackout") price += 35;
    // Minimum order
    price = Math.max(price, 49);

    set({ estimatedPrice: Math.round(price * 100) / 100 });
  },

  reset: () => set(initialState),
}));
