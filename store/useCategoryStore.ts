import { create } from "zustand";

interface CategoryStoreState {
  selectedCategory: string;
  setSelectedCategory: (category: string) => void;
  categories: string[];
  setCategories: (category: string[]) => void;
}

export const useCategoryStore = create<CategoryStoreState>((set) => ({
  selectedCategory: "All",
  setSelectedCategory: (category: string) =>
    set({ selectedCategory: category }),
  categories: [],
  setCategories: (category) => set({ categories: category }),
}));
