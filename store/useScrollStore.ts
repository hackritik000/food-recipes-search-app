import { create } from "zustand";

interface ScrollStoreState {
  scroll: number;
  setScroll: (scroll: number) => void;
}

export const useScrollStore = create<ScrollStoreState>((set) => ({
  scroll: 0,
  setScroll: (num: number) => set({ scroll: num }),
}));
