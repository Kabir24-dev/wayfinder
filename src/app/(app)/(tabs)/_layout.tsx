import { Ionicons } from "@expo/vector-icons";
import { Tabs } from "expo-router";
import type { ColorValue } from "react-native";
import MenuButton from "../../../components/MenuButton";
import { employees } from "../../../data/employees";
import { colors } from "../../../theme/colors";
import { fonts } from "../../../theme/typography";

type IconName = keyof typeof Ionicons.glyphMap;

function tabIcon(name: IconName) {
  return ({ color, size }: { color: ColorValue; size: number }) => (
    <Ionicons name={name} color={color as string} size={size} />
  );
}

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerStyle: { backgroundColor: colors.primary },
        headerTintColor: colors.onPrimary,
        headerTitleStyle: { fontFamily: fonts.heading, fontSize: 18 },
        headerLeft: () => <MenuButton />,
        tabBarActiveTintColor: colors.accent,
        tabBarInactiveTintColor: colors.textMuted,
        tabBarLabelStyle: { fontFamily: fonts.bodyMedium },
      }}
    >
      <Tabs.Screen name="index" options={{ title: "Dashboard", tabBarIcon: tabIcon("home") }} />
      <Tabs.Screen
        name="employees"
        options={{
          title: "Employees",
          headerShown: false, // the employees stack has its own header
          tabBarIcon: tabIcon("people"),
          tabBarBadge: employees.length,
          tabBarBadgeStyle: { backgroundColor: colors.accent, color: colors.onAccent },
        }}
      />
      <Tabs.Screen name="profile" options={{ title: "Profile", tabBarIcon: tabIcon("person") }} />
      <Tabs.Screen name="help" options={{ title: "Help", href: null }} />
    </Tabs>
  );
}