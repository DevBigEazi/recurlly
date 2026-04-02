import { tabs } from "@/constants/data";
import { colors, components } from "@/constants/theme";
import { Tabs } from "expo-router";
import { Image, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const TabLayout = () => {
  const insets = useSafeAreaInsets();
  const tabBar = components.tabBar;

  const TabIcon = ({ focused, icon }: TabIconProps) => (
    <View
      style={{
        width: tabBar.iconFrame,
        height: tabBar.iconFrame,
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <View
        style={{
          width: tabBar.iconFrame,
          height: tabBar.iconFrame,
          borderRadius: 100,
          backgroundColor: focused ? colors.accent : "transparent",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Image
          source={icon}
          resizeMode="contain"
          style={{ width: 24, height: 24 }}
        />
      </View>
    </View>
  );

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: false,
        tabBarStyle: {
          position: "absolute",
          bottom: Math.max(insets.bottom, tabBar.horizontalInset),
          height: tabBar.height,
          marginHorizontal: tabBar.horizontalInset,
          borderRadius: tabBar.radius,
          backgroundColor: colors.primary,
        },
        tabBarItemStyle: {
          paddingVertical: tabBar.height / 2 - tabBar.iconFrame / 1.6,
        },
        tabBarIconStyle: {
          width: tabBar.iconFrame,
          height: tabBar.iconFrame,
          alignSelf: "center",
        },
      }}
    >
      {tabs.map((tab) => (
        <Tabs.Screen
          key={tab.name}
          name={tab.name}
          options={{
            title: tab.title,
            tabBarIcon: ({ focused }) => (
              <TabIcon focused={focused} icon={tab.icon} />
            ),
          }}
        />
      ))}
    </Tabs>
  );
};

export default TabLayout;
