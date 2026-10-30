import React from "react";
import { Tabs } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { C } from "../../src/theme";

const icons: Record<string, keyof typeof Ionicons.glyphMap> = {
  index: "grid-outline", tasks: "checkmark-done-outline", habits: "leaf-outline",
  journal: "book-outline", money: "wallet-outline"
};
export default function TabLayout() {
  return <Tabs screenOptions={({ route }) => ({
    headerShown: false,
    tabBarActiveTintColor: C.cyan,
    tabBarInactiveTintColor: C.muted,
    tabBarStyle: { backgroundColor: C.panel, borderTopColor: C.line, height: 68, paddingTop: 8, paddingBottom: 9 },
    tabBarLabelStyle: { fontSize: 10, fontWeight: "700" },
    tabBarIcon: ({ color, size }) => <Ionicons name={icons[route.name] ?? "ellipse-outline"} size={size} color={color} />
  })}>
    <Tabs.Screen name="index" options={{ title: "Today" }} />
    <Tabs.Screen name="tasks" options={{ title: "Tasks" }} />
    <Tabs.Screen name="habits" options={{ title: "Habits" }} />
    <Tabs.Screen name="journal" options={{ title: "Journal" }} />
    <Tabs.Screen name="money" options={{ title: "Money" }} />
  </Tabs>;
}
