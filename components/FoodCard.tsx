import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import { ImageBackground, Text, TouchableOpacity, View } from "react-native";
import { LikedComponent } from "./LikedComponent";
import RatingBadge from "./RatingBadge";

export interface FoodItem {
  idMeal: string;
  strMeal: string;
  strMealThumb: string;
}

const chef = ["Chef John", "Spicy Nelly", "Mark Kelvin", "Laura Wilson"];

export default function FoodCard({ item }: { item: FoodItem }) {
  const router = useRouter();
  return (
    <TouchableOpacity
      onPress={() =>
        router.push({
          pathname: "/detail-recipe",
          params: { idMeal: item.idMeal, name: item.strMeal },
        })
      }
      accessible
      accessibilityLabel={item.strMeal}
      accessibilityHint={`Navigates to recipe details ${item.strMeal}`}
      activeOpacity={0.88}
      className="flex-1 m-1.5 rounded-2xl overflow-hidden "
      style={{ minHeight: 160 }}
    >
      <ImageBackground
        source={{ uri: item.strMealThumb }}
        className="flex-1 justify-between"
        resizeMode="cover"
        style={{ minHeight: 160 }}
      >
        <LinearGradient
          colors={["rgba(0,0,0,0)", "rgba(0,0,0,1)"]}
          className="absolute inset-0 rounded-2xl"
        />

        <View className="flex-row justify-between p-2">
          <LikedComponent
            item={item}
            style={{
              backgroundColor: "#fff5",
              padding: 5,
              borderRadius: 100,
            }}
          />
          <RatingBadge rating={Math.round(Math.random() * 5)} />
        </View>

        <View className="p-3">
          <Text
            className="text-white font-bold text-sm leading-tight"
            numberOfLines={2}
          >
            {item.strMeal}
          </Text>

          <Text className="text-white/70 text-xs mt-1">
            By {chef[Math.round(Math.random() * chef.length)]}
          </Text>
        </View>
      </ImageBackground>
    </TouchableOpacity>
  );
}
