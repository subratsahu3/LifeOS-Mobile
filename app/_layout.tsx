import React from "react";
import { Stack } from "expo-router";
import { SQLiteProvider } from "expo-sqlite";
import { StatusBar } from "expo-status-bar";
import { initDb } from "../src/db";
import { C } from "../src/theme";

export default function RootLayout() {
  return <SQLiteProvider databaseName="lifeos.db" onInit={initDb}>
    <StatusBar style="light" />
    <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: C.bg } }}>
      <Stack.Screen name="(tabs)" />
    </Stack>
  </SQLiteProvider>;
}
