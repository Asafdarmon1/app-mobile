import { View, Text, Pressable } from "react-native";
import { useRouter } from "expo-router";

export default function Home() {
  const router = useRouter();

  return (
    <View className="flex-1 items-center justify-center bg-slate-900">
      <Text className="text-white mb-4 text-xl">רישמת קניות</Text>

      <Pressable
        onPress={() => router.replace("/login")}
        className="mt-4 px-4 py-2 rounded-lg bg-red-500"
      >
        <Text className="text-white">התנתק</Text>
      </Pressable>
    </View>
  );
}