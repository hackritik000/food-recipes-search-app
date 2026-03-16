import { Skeleton } from "moti/skeleton";
import { Dimensions, View } from "react-native";

const FoodCardSkeleton = () => {
  const windowWidth = Dimensions.get("window").width;
  return (
    <View
      className="flex-1 m-1.5 rounded-2xl overflow-hidden"
      style={{ minHeight: 160, minWidth: windowWidth / 3 }}
    >
      <Skeleton
        width="100%"
        height={160}
        radius={16}
        transition={{ type: "timing", duration: 1200 }}
        colors={["#E1E9EE", "#F2F8FC", "#E1E9EE"]}
      />
      {/* Chef & title overlay shimmer */}
      <View className="absolute bottom-0 left-0 right-0 p-3 gap-1.5">
        <Skeleton
          width="70%"
          height={13}
          radius={6}
          transition={{ type: "timing", duration: 1200 }}
          colors={["#D0D8DE", "#E8F0F5", "#D0D8DE"]}
        />
        <Skeleton
          width="45%"
          height={10}
          radius={6}
          transition={{ type: "timing", duration: 1200 }}
          colors={["#D0D8DE", "#E8F0F5", "#D0D8DE"]}
        />
      </View>
      {/* Heart button shimmer */}
      <View className="absolute top-2 left-2">
        <Skeleton
          width={32}
          height={32}
          radius={16}
          transition={{ type: "timing", duration: 1200 }}
          colors={["#D0D8DE", "#E8F0F5", "#D0D8DE"]}
        />
      </View>
      {/* Rating badge shimmer */}
      <View className="absolute top-2 right-2">
        <Skeleton
          width={48}
          height={24}
          radius={12}
          transition={{ type: "timing", duration: 1200 }}
          colors={["#D0D8DE", "#E8F0F5", "#D0D8DE"]}
        />
      </View>
    </View>
  );
};

export const FoodCardSkeletonGrid = ({ count = 6 }: { count?: number }) => {
  return (
    <View className=" ">
      <View
        style={{
          height: 200,
        }}
      ></View>
      <View className="flex-row flex-wrap">
        {Array.from({ length: count }).map((_, i) => (
          <FoodCardSkeleton key={String(i)} />
        ))}
      </View>
    </View>
  );
};
