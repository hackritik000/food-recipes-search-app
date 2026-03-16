import { FlashList } from "@shopify/flash-list";
import { Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { BackComponent } from "@/components/BackComponent";
import EmptyState from "@/components/EmptyState";
import FoodCard, { type FoodItem } from "@/components/FoodCard";
import { useWishlistStore } from "@/store/useWishlistStore";

export default function WishList() {
  const likedFoods = useWishlistStore((state) => state.foods);

  const renderItem = ({ item }: { item: FoodItem }) => <FoodCard item={item} />;

  if (likedFoods.length === 0) {
    return (
      <SafeAreaView className="flex-1 bg-background">
        <Header />
        <EmptyState
          subtitle="Your wishlist is empty"
          title="No WishList Found"
        />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-background">
      <Header />
      <FlashList
        data={likedFoods}
        keyExtractor={(item) => item.idMeal}
        numColumns={2}
        renderItem={renderItem}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
}

const Header = () => {
  return (
    <View className="flex-row items-center justify-center px-4 py-8 relative">
      <View className="absolute left-4">
        <BackComponent />
      </View>
      <Text
        accessible
        accessibilityLabel="WishList"
        className="text-xl font-bold text-[rbga(18,18,18,1] "
      >
        WishList
      </Text>
    </View>
  );
};
