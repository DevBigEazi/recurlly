import ListHeading from "@/components/ListHeading";
import SubscriptionCard from "@/components/SubscriptionCard";
import UpcomingSubscriptionCard from "@/components/UpcomingSubscriptionCard";
import {
  HOME_BALANCE,
  HOME_SUBSCRIPTIONS,
  HOME_USER,
  UPCOMING_SUBSCRIPTIONS,
} from "@/constants/data";
import { icons } from "@/constants/icons";
import images from "@/constants/images";
import { formatCurrency } from "@/lib/utils";
import dayjs from "dayjs";
import { styled } from "nativewind";
import { useState } from "react";
import { FlatList, Image, Text, View } from "react-native";
import { SafeAreaView as RNSafeAreaView } from "react-native-safe-area-context";

const SafeAreaView = styled(RNSafeAreaView);

export default function HomeScreen() {
  const [expandedSubscriptionId, setExpandedSubscriptionId] = useState<
    string | null
  >(null);

  return (
    <SafeAreaView
      className="flex-1 bg-background"
      edges={["top", "left", "right"]}
      style={{ padding: 20 }}
    >
      <FlatList
        ListHeaderComponent={
          <>
            <View className="mb-2.5 flex-row items-center justify-between">
              <View className="flex-row items-center">
                <Image
                  source={images.avatar}
                  className="rounded-full"
                  style={{ height: 64, width: 64 }}
                />
                <Text className="ml-4 text-xl font-sans-bold text-primary">
                  {HOME_USER.name}
                </Text>
              </View>
              <View className="border-2 border-border h-12 w-12 items-center justify-center rounded-full">
                <Image source={icons.add} style={{ height: 30, width: 30 }} />
              </View>
            </View>

            {/* Balance card */}
            <View className="my-2.5 min-h-50 justify-between gap-5 rounded-bl-4xl rounded-tr-4xl bg-accent p-6">
              <Text className="text-xl font-sans-semibold text-white/80">
                Balance
              </Text>

              <View className="flex-row items-center justify-between">
                <Text className="text-4xl font-sans-extrabold text-white">
                  {formatCurrency(HOME_BALANCE.amount)}
                </Text>
                <Text className="text-xl font-sans-medium text-white">
                  {dayjs(HOME_BALANCE.nextRenewalDate).format("DD/MM")}
                </Text>
              </View>
            </View>

            <View className="mb-5">
              <ListHeading title="Upcoming" />
              <FlatList
                data={UPCOMING_SUBSCRIPTIONS}
                keyExtractor={(item) => item.id}
                renderItem={(item) => (
                  <UpcomingSubscriptionCard data={item.item} />
                )}
                horizontal
                showsHorizontalScrollIndicator={false}
                ListEmptyComponent={
                  <Text className="py-4 text-sm font-sans-medium text-black/60">
                    No upcoming subscriptions
                  </Text>
                }
              />
            </View>
            <ListHeading title="All Subscriptions" />
          </>
        }
        data={HOME_SUBSCRIPTIONS}
        keyExtractor={(item) => item.id}
        renderItem={(item) => (
          <SubscriptionCard
            {...item.item}
            expanded={expandedSubscriptionId === item.item.id}
            onPress={() =>
              setExpandedSubscriptionId((currentId) =>
                currentId === item.item.id ? null : item.item.id,
              )
            }
          />
        )}
        extraData={expandedSubscriptionId}
        showsVerticalScrollIndicator={false}
        ItemSeparatorComponent={() => <View className="h-4" />}
        contentContainerStyle={{ paddingBottom: 100 }}
        ListEmptyComponent={
          <Text className="py-4 text-sm font-sans-medium text-black/60">
            No subscriptions
          </Text>
        }
      />
    </SafeAreaView>
  );
}
