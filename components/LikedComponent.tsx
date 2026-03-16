import { Ionicons } from "@expo/vector-icons";
import {
  TouchableOpacity,
  type TouchableWithoutFeedbackProps,
} from "react-native";
import { useIsWishListed, useWishlistStore } from "@/store/useWishlistStore";
import type { FoodItem } from "./FoodCard";

export const LikedComponent = ({
  item,
  style,
  size = 18,
  dark = false,
}: {
  item: FoodItem;
  style?: TouchableWithoutFeedbackProps["style"];
  size?: number;
  dark?: boolean;
}) => {
  const toggleWishlist = useWishlistStore((state) => state.toggleWishlist);
  const isWishlisted = useIsWishListed(item.idMeal);
  return (
    <TouchableOpacity
      onPress={() => toggleWishlist(item)}
      accessibilityLabel="Toggle Wishlist"
      accessible
      accessibilityHint={`${isWishlisted ? "remove" : "add"} ${item.strMeal} to wishlist`}
      style={[
        {
          padding: 6,
          borderRadius: "100%",
          backgroundColor: "#fff5",
        },
        style,
      ]}
    >
      <Ionicons
        name={isWishlisted ? "heart" : "heart-outline"}
        size={size}
        color={isWishlisted ? "#ff4d4f" : dark ? "black" : "white"}
      />
    </TouchableOpacity>
  );
};
