import React from "react";
import { View, Text } from "react-native";

interface EmptyStateProps {
  emoji?: string;
  title?: string;
  subtitle?: string;
}

export default function EmptyState({
  emoji = "🍽️",
  title = "No dishes found",
  subtitle = "Try a different search or category",
}: EmptyStateProps) {
  return (
    <View className="flex-1 items-center justify-center py-20">
      <Text className="text-5xl mb-4">{emoji}</Text>
      <Text className="text-lg font-bold text-gray-800">{title}</Text>
      <Text className="text-sm text-gray-400 mt-1 text-center px-8">
        {subtitle}
      </Text>
    </View>
  );
}
