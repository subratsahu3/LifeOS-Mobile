import React, { useCallback, useState } from "react";
import { Alert, ScrollView, Text } from "react-native";
import { useFocusEffect } from "@react-navigation/native";
import { useSQLiteContext } from "expo-sqlite";
import { Action, Field, Heading, Panel, Screen, SmallText } from "../../src/ui";
import { C } from "../../src/theme";
import type { JournalEntry } from "../../src/db";

export default function Journal() {
  const db = useSQLiteContext();
  const [body, setBody] = useState("");
  const [entries, setEntries] = useState<JournalEntry[]>([]);
  const load = useCallback(async () => setEntries(await db.getAllAsync<JournalEntry>("SELECT id,body,created_at FROM journal ORDER BY id DESC LIMIT 30")), [db]);
  useFocusEffect(useCallback(() => { load(); }, [load]));
  const save = async () => { if (!body.trim()) return; await db.runAsync("INSERT INTO journal (body) VALUES (?)", body.trim()); setBody(""); load(); };
  const remove = (id: number) => Alert.alert("Delete entry?", "This cannot be undone.", [{ text: "Cancel", style: "cancel" }, { text: "Delete", style: "destructive", onPress: async () => { await db.runAsync("DELETE FROM journal WHERE id=?", id); load(); } }]);
  return <Screen><ScrollView keyboardShouldPersistTaps="handled">
    <Heading title="Journal" subtitle="A quiet space to reflect. Your entries stay on this device." />
    <Panel><Text style={{ color: C.violet, fontWeight: "800", marginBottom: 12 }}>TODAY'S THOUGHTS</Text><Field multiline value={body} onChangeText={setBody} placeholder="What is on your mind today?" style={{ minHeight: 120, textAlignVertical: "top" }} /><Action title="Save reflection" onPress={save} /><SmallText>Keep it honest. A few lines are enough.</SmallText></Panel>
    <Text style={{ color: C.muted, fontSize: 10, letterSpacing: 2, marginBottom: 12 }}>RECENT REFLECTIONS</Text>
    {entries.map(e => <Panel key={e.id}><Text style={{ color: C.muted, fontSize: 10, marginBottom: 8 }}>{new Date(e.created_at.replace(" ", "T") + "Z").toLocaleString()}</Text><Text onLongPress={() => remove(e.id)} style={{ color: C.text, fontSize: 14, lineHeight: 21 }}>{e.body}</Text><SmallText>Hold an entry to delete it.</SmallText></Panel>)}
  </ScrollView></Screen>;
}
