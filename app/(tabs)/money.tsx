import React, { useCallback, useState } from "react";
import { Alert, ScrollView, Text, View } from "react-native";
import { useFocusEffect } from "@react-navigation/native";
import { useSQLiteContext } from "expo-sqlite";
import { Action, Field, Heading, Panel, Screen } from "../../src/ui";
import { C } from "../../src/theme";
import type { Expense } from "../../src/db";

export default function Money() {
  const db = useSQLiteContext();
  const [items, setItems] = useState<Expense[]>([]);
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const load = useCallback(async () => setItems(await db.getAllAsync<Expense>("SELECT id,title,amount,created_at FROM expenses ORDER BY id DESC LIMIT 50")), [db]);
  useFocusEffect(useCallback(() => { load(); }, [load]));
  const total = items.reduce((sum, e) => sum + e.amount, 0);
  const add = async () => {
    const value = Number(amount);
    if (!title.trim() || !Number.isFinite(value) || value <= 0) { Alert.alert("Check your entry", "Add a description and an amount greater than zero."); return; }
    await db.runAsync("INSERT INTO expenses (title,amount) VALUES (?,?)", title.trim(), value);
    setTitle(""); setAmount(""); load();
  };
  return <Screen><ScrollView keyboardShouldPersistTaps="handled">
    <Heading title="Money" subtitle="A simple view of where your money goes." />
    <Panel style={{ backgroundColor: "#17251F", borderColor: "#315C4C" }}><Text style={{ color: C.mint, fontSize: 10, fontWeight: "900", letterSpacing: 2 }}>RECORDED EXPENSES</Text><Text style={{ color: C.text, fontSize: 32, fontWeight: "900", marginTop: 8 }}>₹{total.toFixed(2)}</Text><Text style={{ color: C.muted, fontSize: 12, marginTop: 5 }}>Total of the latest {items.length} records</Text></Panel>
    <Panel><Text style={{ color: C.amber, fontWeight: "800", marginBottom: 12 }}>ADD AN EXPENSE</Text><Field value={title} onChangeText={setTitle} placeholder="What did you spend on?" /><Field value={amount} onChangeText={setAmount} placeholder="Amount in ₹" keyboardType="decimal-pad" /><Action title="＋  Save expense" onPress={add} /></Panel>
    <Text style={{ color: C.muted, fontSize: 10, letterSpacing: 2, marginBottom: 12 }}>RECENT ACTIVITY</Text>
    {items.map(e => <Panel key={e.id} style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}><View style={{ flex: 1 }}><Text style={{ color: C.text, fontWeight: "700" }}>{e.title}</Text><Text style={{ color: C.muted, fontSize: 11, marginTop: 4 }}>{new Date(e.created_at.replace(" ", "T") + "Z").toLocaleDateString()}</Text></View><Text style={{ color: C.amber, fontWeight: "900" }}>− ₹{e.amount.toFixed(2)}</Text></Panel>)}
  </ScrollView></Screen>;
}
