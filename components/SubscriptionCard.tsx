import {
  formatCurrency,
  formatStatusLabel,
  formatSubscriptionDateTime,
} from "@/lib/utils";
import clsx from "clsx";
import React from "react";
import { Image, Pressable, Text, View } from "react-native";

const SubscriptionCard = ({
  name,
  price,
  icon,
  currency,
  billing,
  category,
  plan,
  renewalDate,
  startDate,
  color,
  onPress,
  status,
  onCancelPress,
  isCancelling,
  expanded,
  paymentMethod,
}: SubscriptionCardProps) => {
  return (
    <Pressable
      onPress={onPress}
      className={clsx(
        "rounded-2xl border border-border p-4",
        expanded ? "bg-subscription" : "bg-card",
      )}
      style={!expanded && color ? { backgroundColor: color } : undefined}
    >
      <View className="flex-row items-center py-2">
        <View className="min-w-0 flex-1 flex-row items-center gap-3">
          <Image
            source={icon}
            style={{ height: 56, width: 56 }}
            className="rounded-lg"
          />
          <View className="min-w-0 flex-1">
            <Text className="mb-1 text-lg font-sans-bold text-primary">
              {name}
            </Text>

            <Text
              className="text-sm font-sans-semibold text-muted-foreground"
              ellipsizeMode="tail"
              numberOfLines={1}
            >
              {category?.trim() || plan?.trim() || renewalDate
                ? formatSubscriptionDateTime(renewalDate)
                : ""}
            </Text>
          </View>
        </View>

        <View className="ml-3 shrink-0 items-end">
          <Text className="mb-1 text-lg font-sans-bold text-primary">
            {formatCurrency(price)}
          </Text>
          <Text className="text-sm font-sans-medium text-muted-foreground">
            {billing}
          </Text>
        </View>
      </View>

      {expanded && (
        <View className="mt-6 gap-4">
          <View className="gap-6">
            <View className="flex-row items-center justify-between gap-3">
              <View className="min-w-0 flex-1 flex-row items-center gap-2">
                <Text className="shrink-0 text-base font-sans-medium text-muted-foreground">
                  Payment Method:
                </Text>
                <Text
                  className="flex-1 font-sans-bold text-primary"
                  numberOfLines={1}
                  ellipsizeMode="tail"
                >
                  {paymentMethod?.trim()}
                </Text>
              </View>
            </View>
            <View className="flex-row items-center justify-between gap-3">
              <View className="min-w-0 flex-1 flex-row items-center gap-2">
                <Text className="shrink-0 text-base font-sans-medium text-muted-foreground">
                  Category:
                </Text>
                <Text
                  className="flex-1 font-sans-bold text-primary"
                  numberOfLines={1}
                  ellipsizeMode="tail"
                >
                  {category?.trim() || plan?.trim()}
                </Text>
              </View>
            </View>
            <View className="flex-row items-center justify-between gap-3">
              <View className="min-w-0 flex-1 flex-row items-center gap-2">
                <Text className="shrink-0 text-base font-sans-medium text-muted-foreground">
                  Start Date:
                </Text>
                <Text
                  className="flex-1 font-sans-bold text-primary"
                  numberOfLines={1}
                  ellipsizeMode="tail"
                >
                  {startDate ? formatSubscriptionDateTime(startDate) : ""}
                </Text>
              </View>
            </View>
            <View className="flex-row items-center justify-between gap-3">
              <View className="min-w-0 flex-1 flex-row items-center gap-2">
                <Text className="shrink-0 text-base font-sans-medium text-muted-foreground">
                  Renewal Date:
                </Text>
                <Text
                  className="flex-1 font-sans-bold text-primary"
                  numberOfLines={1}
                  ellipsizeMode="tail"
                >
                  {renewalDate ? formatSubscriptionDateTime(renewalDate) : ""}
                </Text>
              </View>
            </View>
            <View className="flex-row items-center justify-between gap-3">
              <View className="min-w-0 flex-1 flex-row items-center gap-2">
                <Text className="shrink-0 text-base font-sans-medium text-muted-foreground">
                  Status:
                </Text>
                <Text
                  className="flex-1 font-sans-bold text-primary"
                  numberOfLines={1}
                  ellipsizeMode="tail"
                >
                  {status ? formatStatusLabel(status) : ""}
                </Text>
              </View>
            </View>
          </View>
        </View>
      )}
    </Pressable>
  );
};

export default SubscriptionCard;
