import { create } from "zustand";
import type { Category } from "@/components/avatar-builder/CategoryNav";

export interface SelectedElement {
  id: string;
  svg_path: string;
}

interface AvatarState {
  activeCategory: Category;
  selection: Partial<Record<Category, SelectedElement>>;
  setActiveCategory: (category: Category) => void;
  setElement: (category: Category, element: SelectedElement) => void;
  clearElement: (category: Category) => void;
}

export const useAvatarStore = create<AvatarState>((set) => ({
  activeCategory: "hair",
  selection: {},
  setActiveCategory: (category) => set({ activeCategory: category }),
  setElement: (category, element) =>
    set((state) => ({ selection: { ...state.selection, [category]: element } })),
  clearElement: (category) =>
    set((state) => {
      const next = { ...state.selection };
      delete next[category];
      return { selection: next };
    }),
}));
