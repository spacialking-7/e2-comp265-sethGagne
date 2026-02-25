import { View, Text, Button } from "react-native";
import { useRouter, useLocalSearchParams } from "expo-router"; // <-- change here

export default function DetailsScreen() {
  const { name } = useLocalSearchParams<{ name: string }>(); // <-- change here
  const router = useRouter();

  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Text style={{ fontSize: 24 }}>Details Screen</Text>
      <Text>Received: {name}</Text>
      <Button title="Go Back" onPress={() => router.back()} />
    </View>
  );
}