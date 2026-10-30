import React, { useCallback, useState } from "react";
import { ScrollView, Text, View } from "react-native";
import { useFocusEffect } from "@react-navigation/native";
import { useSQLiteContext } from "expo-sqlite";
import { Action, Field, Heading, Panel, Screen } from "../../src/ui";
import { C } from "../../src/theme";
import type { Habit } from "../../src/db";
import { todayKey } from "../../src/db";

export default function Habits() {
  const db = useSQLiteContext();
  const [items, setItems] = useState<Habit[]>([]);
  const [title, setTitle] = useState("");
  const load = useCallback(async () => setItems(await db.getAllAsync<Habit>("SELECT id,title,streak,last_done FROM habits ORDER BY id DESC")), [db]);
  useFocusEffect(useCallback(() => { load(); }, [load]));
  const add = async () => { if (!title.trim()) return; await db.runAsync("INSERT INTO habits (title) VALUES (?)", title.trim()); setTitle(""); load(); };
  const check = async (h: Habit) => {
    if (h.last_done === todayKey()) return;
    await db.runAsync("UPDATE habits SET streak=streak+1,last_done=? WHERE id=?", todayKey(), h.id); load();
  };
  return <Screen><ScrollView keyboardShouldPersistTaps="handled">
    <Heading title="Habits" subtitle="Small actions. Consistent energy. Meaningful change." />
    <Panel><Text style={{ color: C.mint, fontWeight: "800", marginBottom: 12 }}>CREATE A HABIT</Text><Field value={title} onChangeText={setTitle} placeholder="e.g. Read for 15 minutes" /><Action title="＋  Add habit" onPress={add} /></Panel>
    {items.map(h => <Panel key={h.id}>
      <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
        <View style={{ flex: 1, paddingRight: 12 }}><Text style={{ color: C.text, fontSize: 16, fontWeight: "800" }}>{h.title}</Text><Text style={{ color: C.muted, marginTop: 6, fontSize: 12 }}>✦ {h.streak} check-ins · {h.last_done === todayKey() ? "Completed today" : "Ready for today"}</Text></View>
        <View style={{ width: 104 }}><Action title={h.last_done === todayKey() ? "Done ✓" : "Check in"} secondary={h.last_done === todayKey()} onPress={() => check(h)} /></View>
      </View>
    </Panel>)}
  </ScrollView></Screen>;
}
