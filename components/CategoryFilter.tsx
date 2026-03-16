import { useQuery } from "@tanstack/react-query";
import { useEffect } from "react";
import { ScrollView, Text, TouchableOpacity } from "react-native";
import { api, methods } from "@/lib/api";
import { useCategoryStore } from "../store/useCategoryStore";

function CategoryChip({ label }: { label: string }) {
  const selectedCategory = useCategoryStore((state) => state.selectedCategory);
  const setSelectedCategory = useCategoryStore(
    (state) => state.setSelectedCategory,
  );
  const isActive = selectedCategory === label;
  return (
    <TouchableOpacity
      onPress={() => setSelectedCategory(label)}
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityHint={`Double tap to filter by ${label}`}
      activeOpacity={0.8}
      className={`mr-2 px-5 py-2 rounded-xl ${
        isActive ? "bg-primary-100" : ""
      }`}
    >
      <Text
        className={`text-sm font-black ${
          isActive ? "text-white" : "text-primary-80"
        }`}
      >
        {label}
      </Text>
    </TouchableOpacity>
  );
}

export default function CategoryFilter() {
  const { isPending, data } = useQuery({
    queryKey: ["categorylist"],
    queryFn: async () => await api(methods.get, `list.php?c=list`),
  });
  const setCategories = useCategoryStore((state) => state.setCategories);

  const categories = data?.meals
    ? ["All", ...data.meals.map((item: any) => item.strCategory)]
    : [];

  useEffect(() => {
    if (categories.length > 0) {
      setCategories(categories);
    }
  }, [setCategories, categories]); // runs after render, when data changes

  if (isPending) return <Text>Loading...</Text>;
  if (!data?.meals) return null;

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={{ paddingRight: 16 }}
      className="py-1"
    >
      {categories.map((category) => (
        <CategoryChip key={category} label={category} />
      ))}
    </ScrollView>
  );
}
