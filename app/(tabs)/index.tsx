import { FlashList } from "@shopify/flash-list";
import {
  useSuspenseInfiniteQuery,
  useSuspenseQuery,
} from "@tanstack/react-query";
import { Suspense } from "react";
import { Image, StatusBar, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import CategoryFilter from "@/components/CategoryFilter";
import EmptyState from "@/components/EmptyState";
import FoodCard, { type FoodItem } from "@/components/FoodCard";
import FoodGrid from "@/components/FoodGrid";
import SearchBar from "@/components/SearchBar";
import { FoodCardSkeletonGrid } from "@/components/Skeleton/FoodCardSkeletonGrid";
import { api, methods } from "@/lib/api";
import { useCategoryStore } from "@/store/useCategoryStore";
import { useScrollStore } from "@/store/useScrollStore";

export default function App() {
  return (
    <SafeAreaView edges={["top"]} className="flex-1 bg-white relative px-4">
      <StatusBar barStyle="dark-content" translucent />
      <Header
        userName="Jay"
        subtitle="What are you having today?"
        avatarUri="https://i.pravatar.cc/150?img=12"
      />
      <Suspense fallback={<FoodCardSkeletonGrid count={10} />}>
        <FoodListByCategoryFilter />
      </Suspense>
    </SafeAreaView>
  );
}

const FoodListByCategoryFilter = () => {
  const selectedCategory = useCategoryStore((state) => state.selectedCategory);
  const { data } = useSuspenseQuery({
    queryKey: ["categoryfilter", selectedCategory],
    queryFn: async () =>
      await api(methods.get, `filter.php?c=${selectedCategory}`),
  });

  if (selectedCategory === "All") {
    return <FetchFoodListForAll />;
  }

  return (
    <View className="flex-1">
      {data.length === 0 ? (
        <EmptyState
          emoji="🍽"
          title="No dishes found"
          subtitle="Try a different search or category"
        />
      ) : (
        <FoodGrid items={data.meals} headerHeight={200} />
      )}
    </View>
  );
};

const FetchFoodListForAll = () => {
  const setScroll = useScrollStore((state) => state.setScroll);
  const categories = useCategoryStore((state) => state.categories);
  const { data, fetchNextPage } = useSuspenseInfiniteQuery({
    queryKey: ["all", ...categories],
    queryFn: async ({ pageParam = categories[1] }) =>
      await api(methods.get, `filter.php?c=${pageParam}`),
    initialPageParam: categories[1],
    getNextPageParam: (_1, _2, _3, allPageParams) =>
      categories[allPageParams.length + 1],
  });

  const renderItem = ({ item }: { item: FoodItem }) => <FoodCard item={item} />;

  const items = data.pages.flatMap((page) => (page.meals ? page.meals : []));

  return (
    <FlashList
      data={items}
      keyExtractor={(item) => item.idMeal}
      numColumns={2}
      onEndReached={() => fetchNextPage()}
      ListHeaderComponent={() => (
        <View
          style={{
            height: 200,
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
};

interface HeaderProps {
  userName?: string;
  subtitle?: string;
  avatarUri?: string;
}

function Header({
  userName = "Jay",
  subtitle = "What are you having today?",
  avatarUri,
}: HeaderProps) {
  const scroll = useScrollStore((state) => state.scroll);

  return (
    <>
      {/* Top Header */}
      <View
        className="absolute top-0 left-0 right-0 px-4 pt-10 pb-4 flex-row justify-between items-center bg-white/95 z-20"
        style={{ transform: [{ translateY: -scroll }] }}
      >
        <View accessible accessibilityLabel={`Hello ${userName}, ${subtitle}`}>
          <Text className="text-2xl font-bold text-gray-900">
            Hello {userName}
          </Text>
          <Text className="text-sm text-gray-400 mt-1">{subtitle}</Text>
        </View>

        <TouchableOpacity
          accessible
          accessibilityLabel="Profile"
          activeOpacity={0.8}
        >
          {avatarUri ? (
            <Image
              source={{ uri: avatarUri }}
              className="w-12 h-12 rounded-2xl"
            />
          ) : (
            <View className="w-12 h-12 rounded-2xl bg-amber-100 items-center justify-center">
              <Text className="text-2xl">👨</Text>
            </View>
          )}
        </TouchableOpacity>
      </View>

      <View
        className="absolute left-0 right-0 px-4 pt-32 pb-4 bg-white/95 z-10"
        style={{ transform: [{ translateY: Math.max(-scroll, -60) }] }}
      >
        <SearchBar placeholder="Search..." />

        <View className="mt-4">
          <CategoryFilter />
        </View>
      </View>
    </>
  );
}
