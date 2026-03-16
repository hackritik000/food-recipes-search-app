import { FlashList } from "@shopify/flash-list";
import { View } from "react-native";
import { useScrollStore } from "@/store/useScrollStore";
import FoodCard, { type FoodItem } from "./FoodCard";

interface FoodGridProps {
  items: FoodItem[];
  headerHeight?: number;
}

export default function FoodGrid({ items, headerHeight }: FoodGridProps) {
  const setScroll = useScrollStore((state) => state.setScroll);
  const renderItem = ({ item }: { item: FoodItem }) => <FoodCard item={item} />;

  return (
    <FlashList
      data={items}
      keyExtractor={(item) => item.idMeal}
      numColumns={2}
      ListHeaderComponent={() => (
        <View
          style={{
            height: headerHeight ? headerHeight : 0,
          }}
        ></View>
      )}
      onScroll={({ nativeEvent }) => {
        setScroll(nativeEvent.contentOffset.y);
      }}
      renderItem={renderItem}
      showsVerticalScrollIndicator={false}
    />
  );
}
