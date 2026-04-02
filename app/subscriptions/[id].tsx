import { Link, useLocalSearchParams } from "expo-router";
import React from "react";
import { Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const SubscriptionDetail = () => {
  const { id } = useLocalSearchParams<{ id: string }>();

  return (
    <SafeAreaView>
      <Text>SubscriptionDetail: {id}</Text>
      <Link href="/subscriptions">Go Back</Link>
    </SafeAreaView>
  );
};

export default SubscriptionDetail;
