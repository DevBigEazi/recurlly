import { Link } from "expo-router";
import { styled } from "nativewind";
import { Text } from "react-native";
import { SafeAreaView as RNSafeAreaView } from "react-native-safe-area-context";

const SafeAreaView = styled(RNSafeAreaView);

export default function HomeScreen() {
  return (
    <SafeAreaView
      className="flex-1 bg-background"
      edges={["top", "left", "right"]}
      style={{ padding: 20 }}
    >
      <Text className="text-primary text-5xl font-sans-extrabold">Home</Text>

      <Link href="/onboarding" className="font-sans-bold">
        Onboarding
      </Link>
      <Link href="/(auth)/sign-in" className="font-sans-bold">
        Sign In
      </Link>
      <Link href="/(auth)/sign-up" className="font-sans-bold">
        Sign Up
      </Link>

      <Link href="/subscriptions/spotify" className="font-sans-bold">
        Spotify
      </Link>
      <Link
        href={{ pathname: "/subscriptions/[id]", params: { id: "claude" } }}
        className="font-sans-bold"
      >
        Claude Max
      </Link>
    </SafeAreaView>
  );
}
