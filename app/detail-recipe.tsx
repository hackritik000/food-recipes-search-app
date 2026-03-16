import { useQuery } from "@tanstack/react-query";
import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import { useLocalSearchParams } from "expo-router";
import {
  Linking,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import YoutubePlayer from "react-native-youtube-iframe";
import { BackComponent } from "@/components/BackComponent";
import { LikedComponent } from "@/components/LikedComponent";
import RecipeDetailSkeleton from "@/components/Skeleton/DetailRecipe";
import { api, methods } from "@/lib/api";

interface Meal {
  idMeal: string;
  strMeal: string;
  strInstructions: string;
  strMealThumb: string;
  strArea: string;
  strCategory: string;
  strSource: string;
  [key: string]: string;
}

const getYoutubeId = (url: string) => {
  const regExp = /(?:youtube\.com\/(?:watch\?v=|embed\/)|youtu\.be\/)([^&?/]+)/;
  const match = url.match(regExp);
  return match ? match[1] : null;
};

export default function RecipeDetail() {
  const { name, idMeal } = useLocalSearchParams();
  const { isError, isPending, data } = useQuery({
    queryKey: ["details", name],
    queryFn: async () => await api(methods.get, `search.php?s=${name}`),
  });

  const getIngredients = (meal: Meal) => {
    const ingredients: { measure: string; name: string }[] = [];
    for (let i = 1; i <= 20; i++) {
      const ingredient = meal[`strIngredient${i}`];
      const measure = meal[`strMeasure${i}`];
      if (ingredient && ingredient.trim() !== "") {
        ingredients.push({
          measure: measure?.trim() ?? "",
          name: ingredient.trim(),
        });
      }
    }
    return ingredients;
  };

  const getSteps = (instructions: string) => {
    return instructions
      .split(/\n+/)
      .map((s) => s.trim())
      .filter((s) => s.length > 10);
  };

  if (isPending) {
    return <RecipeDetailSkeleton />;
  }

  if (isError || !data?.meals?.length) {
    return (
      <View className="flex-1 items-center justify-center bg-white">
        <Text className="text-red-400 text-sm">Failed to load recipe.</Text>
      </View>
    );
  }

  const meal = data.meals.find((m: Meal) => m.idMeal === idMeal);
  const ingredients = getIngredients(meal);
  const steps = getSteps(meal.strInstructions);
  return (
    <ScrollView
      className="flex-1 bg-white"
      showsVerticalScrollIndicator={false}
    >
      <View>
        <View className="relative w-full" style={{ height: 320 }}>
          <Image
            source={{ uri: meal.strMealThumb }}
            style={{ width: "100%", height: 320 }}
            contentFit="cover"
          />
          <View className="rounded-full bg-white/50 py-3 pl-3 pr-2 absolute top-8 left-4">
            <BackComponent />
          </View>
          <View className="absolute top-8 right-4 ">
            <LikedComponent
              item={meal}
              style={{ backgroundColor: "#fff9", padding: 10 }}
              size={24}
              dark
            />
          </View>
          <LinearGradient
            colors={["transparent", "rgba(0,0,0,0.72)"]}
            style={{
              position: "absolute",
              bottom: 0,
              left: 0,
              right: 0,
              height: 200,
              justifyContent: "flex-end",
              padding: 20,
            }}
          >
            {/* Badge */}
            <View
              className="flex-row items-center self-start mb-2 px-3 py-1 rounded-full"
              accessible
              accessibilityLabel={`${meal.strArea} · ${meal.strCategory}`}
              style={{
                backgroundColor: "rgba(255,255,255,0.2)",
                borderWidth: 0.5,
                borderColor: "rgba(255,255,255,0.35)",
              }}
            >
              <Text
                style={{
                  color: "#fff",
                  fontSize: 11,
                  fontWeight: "500",
                  letterSpacing: 1,
                  textTransform: "uppercase",
                }}
              >
                🇻🇪 {meal.strArea} · {meal.strCategory}
              </Text>
            </View>

            <Text
              style={{
                color: "#fff",
                fontSize: 28,
                fontWeight: "700",
                lineHeight: 34,
              }}
              accessible
              accessibilityLabel={meal.strMeal}
            >
              {meal.strMeal}
            </Text>
            <Text
              style={{
                color: "rgba(255,255,255,0.72)",
                fontSize: 13,
                fontWeight: "300",
                marginTop: 4,
              }}
              accessible
              accessibilityLabel="Stuffed corn arepa with black beans, ripe plantain & shredded meat"
            >
              Stuffed corn arepa with black beans, ripe plantain & shredded meat
            </Text>
          </LinearGradient>
          <View className="absolute left-0 -bottom-4 right-0 w-full bg-white z-50 h-8 rounded-tl-full rounded-tr-full"></View>
        </View>

        <View className="px-4 pt-5 pb-10">
          <View className="flex-row gap-2 mb-6">
            {[
              { label: "Serves", value: "2–4" },
              { label: "Origin", value: meal.strArea },
              { label: "Category", value: meal.strCategory },
              { label: "Method", value: "Grill / Pan" },
            ].map((meta) => (
              <View
                key={meta.label}
                className="flex-1 items-center rounded-xl py-3"
                accessible
                accessibilityLabel={`${meta.label}: ${meta.value}`}
                style={{ backgroundColor: "#F5F5F2" }}
              >
                <Text
                  style={{
                    fontSize: 10,
                    color: "#9E9E9E",
                    textTransform: "uppercase",
                    letterSpacing: 1,
                    fontWeight: "500",
                    marginBottom: 3,
                  }}
                >
                  {meta.label}
                </Text>
                <Text
                  style={{
                    fontSize: 13,
                    fontWeight: "500",
                    color: "#1A1A1A",
                  }}
                  numberOfLines={1}
                >
                  {meta.value}
                </Text>
              </View>
            ))}
          </View>

          <Text
            style={{
              fontSize: 10,
              textTransform: "uppercase",
              letterSpacing: 1.5,
              fontWeight: "500",
              color: "#9E9E9E",
              marginBottom: 12,
            }}
            accessible
            accessibilityLabel="Ingredients"
          >
            Ingredients
          </Text>
          <View
            style={{
              flexDirection: "row",
              flexWrap: "wrap",
              gap: 8,
              marginBottom: 28,
            }}
          >
            {ingredients.map((item, index) => (
              <View
                key={index.toString()}
                style={{
                  width: "47.5%",
                  flexDirection: "row",
                  alignItems: "flex-start",
                  gap: 8,
                  backgroundColor: "#F5F5F2",
                  borderRadius: 10,
                  padding: 10,
                }}
                accessible
                accessibilityLabel={`${item.name} ${item.measure}`}
              >
                <View
                  style={{
                    width: 7,
                    height: 7,
                    borderRadius: 4,
                    backgroundColor: "#71B1A1",
                    marginTop: 5,
                  }}
                />
                <View style={{ flex: 1 }}>
                  {item.measure ? (
                    <Text
                      style={{
                        fontSize: 11,
                        color: "#9E9E9E",
                        fontWeight: "500",
                        marginBottom: 1,
                      }}
                    >
                      {item.measure}
                    </Text>
                  ) : null}
                  <Text
                    style={{
                      fontSize: 13,
                      color: "#1A1A1A",
                      lineHeight: 18,
                    }}
                  >
                    {item.name}
                  </Text>
                </View>
              </View>
            ))}
          </View>

          <View
            style={{
              height: 0.5,
              backgroundColor: "#E0E0E0",
              marginBottom: 24,
            }}
          />

          <Text
            style={{
              fontSize: 10,
              textTransform: "uppercase",
              letterSpacing: 1.5,
              fontWeight: "500",
              color: "#9E9E9E",
              marginBottom: 16,
            }}
            accessible
            accessibilityLabel="Instructions"
          >
            Instructions
          </Text>
          <View style={{ gap: 16, marginBottom: 28 }}>
            {steps.map((step, index) => (
              <View
                key={index.toString()}
                style={{ flexDirection: "row", gap: 14 }}
                accessible
                accessibilityLabel={`Step ${index + 1}: ${step}`}
              >
                <Text
                  style={{
                    fontSize: 22,
                    fontWeight: "700",
                    color: "#71B1A1",
                    minWidth: 28,
                    lineHeight: 26,
                  }}
                >
                  {index + 1}
                </Text>
                <Text
                  style={{
                    flex: 1,
                    fontSize: 14,
                    color: "#555",
                    lineHeight: 22,
                    paddingTop: 2,
                  }}
                >
                  {step}
                </Text>
              </View>
            ))}
          </View>

          <View
            style={{
              height: 0.5,
              backgroundColor: "#E0E0E0",
              marginBottom: 20,
            }}
          />

          {meal?.strYoutube && meal.strYoutube.trim() !== "" && (
            <YoutubePlayer
              height={220}
              play={false}
              videoId={getYoutubeId(meal.strYoutube)}
            />
          )}

          {meal.strSource ? (
            <TouchableOpacity
              onPress={() => Linking.openURL(meal.strSource)}
              style={{
                alignSelf: "flex-start",
                flexDirection: "row",
                alignItems: "center",
                gap: 6,
                paddingHorizontal: 14,
                paddingVertical: 9,
                borderRadius: 8,
                borderWidth: 0.5,
                borderColor: "#D0D0D0",
              }}
            >
              <Text style={{ fontSize: 13, color: "#1A73E8" }}>
                View original source ↗
              </Text>
            </TouchableOpacity>
          ) : null}
        </View>
      </View>
    </ScrollView>
  );
}
