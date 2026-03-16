import { Text, View } from "react-native";

interface RatingBadgeProps {
  rating: number;
}

export default function RatingBadge({ rating }: RatingBadgeProps) {
  return (
    <View className="flex-row items-center bg-amber-400 rounded-full px-2 py-0.5 gap-0.5">
      <Text className="text-white text-xs font-bold">⭐</Text>
      <Text className="text-white text-xs font-bold">{rating.toFixed(1)}</Text>
    </View>
  );
}
