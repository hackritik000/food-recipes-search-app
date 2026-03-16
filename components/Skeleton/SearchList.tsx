import { MotiView } from "moti";
import { Skeleton } from "moti/skeleton";
import { ScrollView, View } from "react-native";

export default function FetchSearchListSkeleton() {
  return (
    <ScrollView className="mt-4 bg-white rounded-2xl px-3">
      <MotiView>
        {Array.from({ length: 8 }).map((_, i) => (
          <View
            key={i.toString()}
            style={{
              flexDirection: "row",
              alignItems: "center",
              paddingVertical: 12,
              borderBottomWidth: i < 7 ? 0.5 : 0,
              borderBottomColor: "#F0F0F0",
            }}
          >
            {/* Thumbnail */}
            <Skeleton colorMode="light" width={64} height={64} radius={8} />

            {/* Text lines */}
            <View style={{ flex: 1, marginLeft: 12, gap: 8 }}>
              <Skeleton colorMode="light" width="70%" height={14} radius={6} />
              <Skeleton colorMode="light" width="45%" height={11} radius={6} />
            </View>

            {/* Arrow */}
            <Skeleton colorMode="light" width={10} height={18} radius={4} />
          </View>
        ))}
      </MotiView>
    </ScrollView>
  );
}
