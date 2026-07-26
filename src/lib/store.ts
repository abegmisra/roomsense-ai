import { create } from 'zustand';

export interface AIResult {
  analysis: {
    roomType: string;
    currentStyle: string;
    furniture: string[];
    wallColors: string[];
    flooring: string;
    ceiling: string;
    lighting: string;
    spaceUtilization: string;
    layout: string;
    storageQuality: string;
    naturalLight: string;
    strengths: string[];
    weaknesses: string[];
    designScore: number;
  };
  implementationPlan: {
    paint: string[];
    furniture: string[];
    lighting: string[];
    curtains: string[];
    storage: string[];
    flooring: string[];
    decor: string[];
    plants: string[];
    accessories: string[];
    wallArt: string[];
    maintenance: string[];
    metadata: {
      priority: string;
      difficulty: string;
      estimatedTime: string;
    };
  };
  budget: {
    low: number;
    medium: number;
    premium: number;
    total: number;
    currency: string;
  };
  shoppingList: {
    product: string;
    category: string;
    approxPriceINR: number;
    priority: string; // Budget Friendly | Mid Range | Premium
    reason: string;
  }[];
}

interface AnalysisStore {
  imageBase64: string | null;
  roomType: string | null;
  style: string | null;
  budgetOption: string | null;
  aiResult: AIResult | null;
  setUploadData: (image: string, roomType: string, style: string, budgetOption: string) => void;
  setAIResult: (result: AIResult) => void;
  clearStore: () => void;
}

export const useAnalysisStore = create<AnalysisStore>((set) => ({
  imageBase64: null,
  roomType: null,
  style: null,
  budgetOption: null,
  aiResult: null,
  setUploadData: (image, roomType, style, budgetOption) => set({ imageBase64: image, roomType, style, budgetOption, aiResult: null }),
  setAIResult: (result) => set({ aiResult: result }),
  clearStore: () => set({ imageBase64: null, roomType: null, style: null, budgetOption: null, aiResult: null })
}));
