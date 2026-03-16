import { MotiView } from "moti";
import { Skeleton } from "moti/skeleton";
import { ScrollView, View } from "react-native";

const SkeletonItem = ({
  width,
  height,
  radius = 6,
}: {
  width: number | `${number}%`;
  height: number;
  radius?: number;
}) => (
  <Skeleton colorMode="light" width={width} height={height} radius={radius} />
);

export default function RecipeDetailSkeleton() {
  return (
    <ScrollView
      className="flex-1 bg-white"
      showsVerticalScrollIndicator={false}
    >
      <MotiView>
        {/* Hero Image */}
        <SkeletonItem width="100%" height={320} radius={0} />

        <View className="px-4 pt-5 pb-10">
          {/* Meta Row */}
          <View className="flex-row gap-2 mb-6">
            {[0, 1, 2, 3].map((i) => (
              <View key={i} style={{ flex: 1 }}>
                <SkeletonItem width="100%" height={52} radius={12} />
              </View>
            ))}
          </View>

          {/* Ingredients label */}
          <View style={{ marginBottom: 12 }}>
            <SkeletonItem width={90} height={10} />
          </View>

          {/* Ingredients grid */}
          <View
            style={{
              flexDirection: "row",
              flexWrap: "wrap",
              gap: 8,
              marginBottom: 28,
            }}
          >
            {Array.from({ length: 6 }).map((_, i) => (
              <View key={i.toString()} style={{ width: "47.5%" }}>
                <SkeletonItem width="100%" height={46} radius={10} />
              </View>
            ))}
          </View>

          {/* Divider */}
          <View
            style={{
              height: 0.5,
              backgroundColor: "#E0E0E0",
              marginBottom: 24,
            }}
          />

          {/* Instructions label */}
          <View style={{ marginBottom: 16 }}>
            <SkeletonItem width={90} height={10} />
          </View>

          {/* Steps */}
          <View style={{ gap: 16, marginBottom: 28 }}>
            {Array.from({ length: 3 }).map((_, i) => (
              <View
                key={i.toString()}
                style={{
                  flexDirection: "row",
                  gap: 14,
                  alignItems: "flex-start",
                }}
              >
                <SkeletonItem width={22} height={22} radius={4} />
                <View style={{ flex: 1, gap: 6 }}>
                  <SkeletonItem width="100%" height={13} />
                  <SkeletonItem width="75%" height={13} />
                  {i === 2 && <SkeletonItem width="50%" height={13} />}
                </View>
              </View>
            ))}
          </View>

          {/* Divider */}
          <View
            style={{
              height: 0.5,
              backgroundColor: "#E0E0E0",
              marginBottom: 20,
            }}
          />

          {/* YouTube player placeholder */}
          <View style={{ marginBottom: 16 }}>
            <SkeletonItem width="100%" height={160} radius={10} />
          </View>

          {/* Source link button */}
          <SkeletonItem width={160} height={34} radius={8} />
        </View>
      </MotiView>
    </ScrollView>
  );
}
