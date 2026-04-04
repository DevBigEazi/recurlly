import { formatCurrency } from "@/lib/utils";
import React from "react";
import { Image, Text, View } from "react-native";

const UpcomingSubscriptionCard = ({ data }: { data: UpcomingSubscription }) => {
  return (
    <View className="mr-8 w-44 rounded-2xl border border-black/10 bg-background p-4">
      <View className="flex-row items-center gap-3">
        <Image source={data.icon} style={{ height: 56, width: 56 }} />
        <View>
          <Text className="text-lg font-sans-bold text-primary">
            {formatCurrency(data.price)}
          </Text>
          <Text
            className="text-sm font-sans-semibold text-muted-foreground"
            numberOfLines={1}
          >
            {data.daysLeft > 1 ? `${data.daysLeft} days left` : "Last day"}
          </Text>
        </View>
      </View>
      <Text className=" mt-2 text-lg font-sans-bold text-primary">
        {data.name}
      </Text>
    </View>
  );
};

export default UpcomingSubscriptionCard;
