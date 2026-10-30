import React, { useCallback, useState } from "react";
import { Alert, ScrollView, Text, View, Pressable } from "react-native";
import { useFocusEffect } from "@react-navigation/native";
import { useSQLiteContext } from "expo-sqlite";
import { Action, Field, Heading, Panel, Screen } from "../../src/ui";
import { C } from "../../src/theme";
import type { Task } from "../../src/db";

export default function Tasks() {
  const db = useSQLiteContext();
  const [items, setItems] = useState<Task[]>([]);
  const [title, setTitle] = useState("");
  const load = useCallback(async () => setItems(await db.getAllAsync<Task>("SELECT id,title,done FROM tasks ORDER BY done ASC,id DESC")), [db]);
  useFocusEffect(useCallback(() => { load(); }, [load]));
  const add = async () => {
    if (!title.trim()) return;
    await db.runAsync("INSERT INTO tasks (title) VALUES (?)", title.trim());
    setTitle(""); load();
  };
  const toggle = async (item: Task) => { await db.runAsync("UPDATE tasks SET done=? WHERE id=?", item.done ? 0 : 1, item.id); load(); };
  const remove = (item: Task) => Alert.alert("Delete task?", item.title, [
    { text: "Cancel", style: "cancel" }, { text: "Delete", style: "destructive", onPress: async () => { await db.runAsync("DELETE FROM tasks WHERE id=?", item.id); load(); } }
  ]);
  return <Screen><ScrollView keyboardShouldPersistTaps="handled">
    <Heading title="Tasks" subtitle="Turn intentions into small, finishable steps." />
    <Panel><Text style={{ color: C.cyan, fontWeight: "800", marginBottom: 12 }}>ADD A TASK</Text><Field value={title} onChangeText={setTitle} placeholder="What needs your attention?" returnKeyType="done" onSubmitEditing={add} /><Action title="＋  Add task" onPress={add} /></Panel>
    {items.map(item => <Pressable key={item.id} onPress={() => toggle(item)} onLongPress={() => remove(item)}><Panel style={{ flexDirection: "row", alignItems: "center", gap: 12 }}>
      <View style={{ width: 25, height: 25, borderRadius: 9, borderWidth: 1, borderColor: item.done ? C.mint : C.line, backgroundColor: item.done ? C.mint : "transparent", alignItems: "center", justifyContent: "center" }}><Text style={{ color: C.bg, fontWeight: "900" }}>{item.done ? "✓" : ""}</Text></View>
      <Text style={{ color: item.done ? C.muted : C.text, fontSize: 15, flex: 1, textDecorationLine: item.done ? "line-through" : "none" }}>{item.title}</Text>
      <Text style={{ color: C.muted, fontSize: 10 }}>HOLD TO DELETE</Text>
    </Panel></Pressable>)}
    {!items.length && <Text style={{ color: C.muted }}>No tasks yet. Add your first one above.</Text>}
  </ScrollView></Screen>;
}
