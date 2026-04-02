import { Link } from "expo-router";
import { Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function HomeScreen() {
  return (
    <SafeAreaView className="flex-1 bg-background">
      <Text className="text-primary">Home</Text>

      <Link href="/onboarding">Onboarding</Link>
      <Link href="/(auth)/sign-in">Sign In</Link>
      <Link href="/(auth)/sign-up">Sign Up</Link>

      <Link href="/subscriptions/spotify">Spotify</Link>
      <Link
        href={{ pathname: "/subscriptions/[id]", params: { id: "claude" } }}
      >
        Claude Max
      </Link>
    </SafeAreaView>
  );
}
