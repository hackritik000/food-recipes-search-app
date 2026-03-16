import { useQuery } from "@tanstack/react-query";
import { useLocalSearchParams } from "expo-router";
import { StatusBar, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { BackComponent } from "@/components/BackComponent";
import EmptyState from "@/components/EmptyState";
import FoodGrid from "@/components/FoodGrid";
import SearchBar from "@/components/SearchBar";
import { FoodCardSkeletonGrid } from "@/components/Skeleton/FoodCardSkeletonGrid";
import { api, methods } from "@/lib/api";

export default function SearchResult() {
  const { query } = useLocalSearchParams();
  if (!query) return null;
  if (Array.isArray(query)) return null;
  return (
    <SafeAreaView edges={["top"]} className="flex-1 bg-white px-4">
      <StatusBar barStyle="dark-content" />
      <View className="flex-row items-center justify-center px-4 py-8 relative ">
        <View className="absolute left-4">
          <BackComponent />
        </View>
        <Text
          accessible
          accessibilityLabel="Search recipes"
          className="text-xl font-bold text-[rbga(18,18,18,1] "
        >
          Search recipes
        </Text>
      </View>
      <SearchBar goBack />
      <FetchSearchList query={query} />
    </SafeAreaView>
  );
}

const FetchSearchList = ({ query }: { query: string }) => {
  const { isPending, isError, data, error } = useQuery({
    queryKey: ["search", query],
    queryFn: async () => await api(methods.get, `search.php?s=${query}`),
    enabled: query.length > 0,
  });

  if (isPending) {
    return <FoodCardSkeletonGrid count={10} />;
  }

  if (isError) {
    return (
      <View className="mt-4">
        <Text>Error: {error.message}</Text>
      </View>
    );
  }

  if (!data?.meals) {
    return (
      <EmptyState
        emoji="🍽"
        title="No dishes found"
        subtitle="Try a different search or category"
      />
    );
  }

  return (
    <>
      <View className="flex-row items-center justify-between px-4 py-6 relative ">
        <Text
          accessible
          accessibilityLabel="Search Result"
          className="text-xl font-bold text-[rbga(18,18,18,1] "
        >
          Search Result
        </Text>
        <Text
          accessible
          accessibilityLabel={`${data.meals.length} results`}
          className="text-sm  text-neutral-gray-3 "
        >
          {data.meals.length} results
        </Text>
      </View>
      <View className="flex-1 ">
        <FoodGrid items={data.meals} headerHeight={0} />
      </View>
    </>
  );
};
