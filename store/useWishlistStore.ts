import AsyncStorage from "@react-native-async-storage/async-storage";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

interface FoodItem {
  idMeal: string;
  strMeal: string;
  strMealThumb: string;
}

interface WishlistStoreState {
  foods: FoodItem[];
  toggleWishlist: (foodItem: FoodItem) => void;
}

export const useWishlistStore = create<WishlistStoreState>()(
  persist(
    (set) => ({
      foods: [],
      toggleWishlist: (foodItem) =>
        set((state) => {
          const isWishlisted = state.foods.some(
            (item) => item.idMeal === foodItem.idMeal,
          );
          return {
            foods: isWishlisted
              ? state.foods.filter((item) => item.idMeal !== foodItem.idMeal)
              : [...state.foods, foodItem],
          };
        }),
    }),
    {
      name: "wishlist-storage",
      storage: createJSONStorage(() => AsyncStorage),
    },
  ),
);

export const useIsWishListed = (idMeal: string) => {
  const wishlist = useWishlistStore((state) => state.foods);
  return wishlist.some((item) => item.idMeal === idMeal);
};
