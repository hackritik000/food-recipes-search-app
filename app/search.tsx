import { Ionicons } from "@expo/vector-icons";
import { debounce } from "@tanstack/react-pacer";
import { useQuery } from "@tanstack/react-query";
import { Image } from "expo-image";
import { router, useFocusEffect, useRouter } from "expo-router";
import {
  ExpoSpeechRecognitionModule,
  useSpeechRecognitionEvent,
} from "expo-speech-recognition";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  Animated,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { BackComponent } from "@/components/BackComponent";
import type { FoodItem } from "@/components/FoodCard";
import FetchSearchListSkeleton from "@/components/Skeleton/SearchList";
import { api, methods } from "@/lib/api";

export default function Search() {
  const [query, setQuery] = useState("");
  const [deboucedQuery, setDebouncedQuery] = useState("");
  const router = useRouter();

  const inputRef = useRef<TextInput>(null);

  useFocusEffect(
    useCallback(() => {
      // Small timeout needed on Android for the screen transition to settle
      const timer = setTimeout(() => {
        inputRef.current?.focus();
      }, 100);

      return () => clearTimeout(timer);
    }, []),
  );

  const deboucedSetQuery = useCallback(
    debounce(setDebouncedQuery, {
      wait: 300,
    }),
    [],
  );

  const queryChangeHandler = (query: string) => {
    deboucedSetQuery(query);
    setQuery(query);
  };

  return (
    <SafeAreaView className="flex-1 bg-background px-4">
      <View className="flex-row  items-center">
        <BackComponent />
        <View
          accessible
          accessibilityRole="button"
          accessibilityLabel="Search"
          accessibilityHint="Search for food"
          className="flex-row items-center bg-white rounded-2xl px-4 py-3 shadow-sm border border-neutral-gray-4 flex-1"
        >
          <Ionicons name="search" size={24} color="gray" />
          <TextInput
            accessible
            accessibilityRole="search"
            accessibilityLabel="Search"
            ref={inputRef}
            value={query}
            onChangeText={queryChangeHandler}
            placeholder="Search food..."
            placeholderTextColor="#AAAAAA"
            className="flex-1 text-gray-800 text-sm"
            returnKeyType="search"
            onSubmitEditing={() => router.push(`/search-result?query=${query}`)}
          />

          <MiceSearch setQuery={queryChangeHandler} />
        </View>
      </View>
      <FetchSearchList query={deboucedQuery} />
    </SafeAreaView>
  );
}

const MiceSearch = ({ setQuery }: { setQuery: (text: string) => void }) => {
  const [listening, setListening] = useState(false);

  const scale = useRef(new Animated.Value(1)).current;
  const opacity = useRef(new Animated.Value(0.6)).current;

  useSpeechRecognitionEvent("result", (event) => {
    setQuery(event.results[0]?.transcript ?? "");
  });

  useSpeechRecognitionEvent("end", () => {
    setListening(false);
  });

  // biome-ignore lint/correctness/useExhaustiveDependencies: <explanation>
  useEffect(() => {
    if (listening) {
      Animated.loop(
        Animated.parallel([
          Animated.timing(scale, {
            toValue: 2,
            duration: 1200,
            useNativeDriver: true,
          }),
          Animated.timing(opacity, {
            toValue: 0,
            duration: 1200,
            useNativeDriver: true,
          }),
        ]),
      ).start();
    } else {
      scale.setValue(1);
      opacity.setValue(0.6);
    }
  }, [listening]);

  const startListening = async () => {
    const permission =
      await ExpoSpeechRecognitionModule.requestPermissionsAsync();

    if (!permission.granted) return;

    setListening(true);

    ExpoSpeechRecognitionModule.start({
      lang: "en-US",
      interimResults: true,
    });
  };

  const stopListening = () => {
    ExpoSpeechRecognitionModule.stop();
  };

  return (
    <TouchableOpacity
      onPress={listening ? stopListening : startListening}
      activeOpacity={0.7}
      accessibilityRole="button"
      accessibilityLabel="Mice Search"
      accessibilityHint={listening ? "Stop listening" : "Start listening"}
      className="ml-2 w-9 h-9 items-center justify-center"
    >
      {listening && (
        <Animated.View
          style={{
            position: "absolute",
            width: 40,
            height: 40,
            borderRadius: 20,
            backgroundColor: "red",
            opacity: opacity,
            transform: [{ scale }],
          }}
        />
      )}

      <View
        className={`w-9 h-9 rounded-full items-center justify-center ${
          listening ? "bg-red-500" : "bg-gray-100"
        }`}
      >
        {listening ? (
          <Ionicons name="mic" size={20} color="white" />
        ) : (
          <Ionicons name="mic" size={20} color="gray" />
        )}
      </View>
    </TouchableOpacity>
  );
};
const FetchSearchList = ({ query }: { query: string }) => {
  const { isPending, isError, data, error } = useQuery({
    queryKey: ["search", query],
    queryFn: async () => await api(methods.get, `search.php?s=${query}`),
  });

  if (isPending) {
    return <FetchSearchListSkeleton />;
  }

  if (isError) {
    return (
      <View>
        <Text>Error: {error.message}</Text>
      </View>
    );
  }

  return (
    <ScrollView className="mt-4 bg-white rounded-2xl px-3">
      {data.meals ? (
        data.meals.slice(0, 15).map((item: FoodItem) => (
          <TouchableOpacity
            key={item.idMeal}
            onPress={() =>
              router.push({
                pathname: "/detail-recipe",
                params: { idMeal: item.idMeal, name: item.strMeal },
              })
            }
            accessible
            accessibilityRole="button"
            accessibilityLabel={item.strMeal}
            accessibilityHint={`Navigates to recipe details ${item.strMeal}`}
            activeOpacity={0.85}
            className="flex-row items-center py-3"
          >
            <Image
              source={{ uri: item.strMealThumb }}
              style={{ width: 64, height: 64, borderRadius: 8 }}
              contentFit="cover"
            />

            <View className="flex-1 ml-3">
              <Text
                className="text-gray-900 font-semibold text-base"
                numberOfLines={1}
              >
                {item.strMeal}
              </Text>

              <Text className="text-gray-400 text-xs mt-1">
                Tap to search this dish
              </Text>
            </View>

            <Text className="text-gray-300 text-lg">›</Text>
          </TouchableOpacity>
        ))
      ) : (
        <View
          accessible
          accessibilityLabel="No dishes found"
          accessibilityHint="Try searching with a different keyword"
          className="items-center py-10"
        >
          <Text className="text-4xl mb-3">🔍</Text>

          <Text className="text-gray-800 font-semibold text-base">
            No dishes found
          </Text>

          <Text className="text-gray-400 text-sm mt-1 text-center px-6">
            Try searching with a different keyword
          </Text>
        </View>
      )}
    </ScrollView>
  );
};
