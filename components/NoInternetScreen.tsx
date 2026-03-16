import { Ionicons } from "@expo/vector-icons";
import { Text, View } from "react-native";

export default function NoInternetScreen() {
  return (
    <View className="flex-1 items-center justify-center bg-white px-6">
      <Ionicons name="cloud-offline-outline" size={80} color="#9ca3af" />

      <Text className="text-xl font-semibold text-gray-800 mt-6">
        No Internet Connection
      </Text>

      <Text className="text-gray-500 text-center mt-2">
        Please check your internet connection and try again.
      </Text>
    </View>
  );
}
