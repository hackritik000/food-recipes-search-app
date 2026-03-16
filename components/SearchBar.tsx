import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { Pressable, Text, View } from "react-native";

export default function SearchBar({
  placeholder = "Search...",
  goBack = false,
}: {
  placeholder?: string;
  goBack?: boolean;
}) {
  const router = useRouter();

  return (
    <Pressable
      accessible
      accessibilityLabel="Search"
      accessibilityHint="Double tap to search"
      onPress={() => (goBack ? router.back() : router.push("/search"))}
    >
      <View className="flex-row items-center bg-white rounded-2xl px-4 py-1 shadow-sm border border-neutral-gray-4">
        <Ionicons name="search" size={24} color="#d9d9d9" className="" />
        <Text className="flex-1 text-neutral-gray-3 text-sm px-4 py-2">
          {placeholder}
        </Text>
      </View>
    </Pressable>
  );
}
