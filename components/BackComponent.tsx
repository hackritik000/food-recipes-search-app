import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { TouchableOpacity } from "react-native";

export const BackComponent = () => {
  return (
    <TouchableOpacity
      accessible
      accessibilityLabel="Back"
      accessibilityRole="button"
      className="pr-2"
      onPress={() => router.back()}
    >
      <Ionicons name="arrow-back" size={24} color="black" />
    </TouchableOpacity>
  );
};
