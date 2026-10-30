import React, { useCallback, useState } from "react";
import { ScrollView, Text, View, StyleSheet } from "react-native";
import { useFocusEffect } from "@react-navigation/native";
import { useSQLiteContext } from "expo-sqlite";
import { Heading, Panel, Screen, SmallText } from "../../src/ui";
import { C } from "../../src/theme";

export default function Home() {
  const db = useSQLiteContext();
  const [stats, setStats] = useState({ tasks: 0, done: 0, habits: 0, spent: 0 });
  useFocusEffect(useCallback(() => {
    let live = true;
    (async () => {
      const t = await db.getFirstAsync<any>("SELECT COUNT(*) as total, SUM(done) as done FROM tasks");
      const h = await db.getFirstAsync<any>("SELECT COUNT(*) as total FROM habits");
      const e = await db.getFirstAsync<any>("SELECT COALESCE(SUM(amount),0) as total FROM expenses WHERE date(created_at)=date('now','localtime')");
      if (live) setStats({ tasks: t?.total ?? 0, done: t?.done ?? 0, habits: h?.total ?? 0, spent: e?.total ?? 0 });
    })();
    return () => { live = false; };
  }, [db]));
  const date = new Date().toLocaleDateString(undefined, { weekday: "long", month: "long", day: "numeric" });
  return <Screen><ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 28 }}>
    <Heading title="Your day, in focus." subtitle={`${date}  ·  Make today count, one small step at a time.`} />
    <Panel style={s.hero}>
      <Text style={s.glow}>YOUR DAILY PULSE</Text>
      <Text style={s.heroTitle}>A little progress{`\n`}goes a long way.</Text>
      <Text style={s.heroSub}>You have completed {stats.done} of {stats.tasks} tasks today. Keep your momentum.</Text>
      <View style={s.track}><View style={[s.fill, { width: `${stats.tasks ? Math.min(100, stats.done / stats.tasks * 100) : 0}%` }]} /></View>
      <Text style={s.percent}>{stats.tasks ? Math.round(stats.done / stats.tasks * 100) : 0}% COMPLETE</Text>
    </Panel>
    <Text style={s.section}>OVERVIEW</Text>
    <View style={s.grid}>
      <Panel style={s.stat}><Text style={s.statIcon}>✦</Text><Text style={s.statValue}>{stats.tasks - stats.done}</Text><Text style={s.statLabel}>Tasks left</Text></Panel>
      <Panel style={s.stat}><Text style={s.statIcon}>◈</Text><Text style={s.statValue}>{stats.habits}</Text><Text style={s.statLabel}>Active habits</Text></Panel>
      <Panel style={s.stat}><Text style={s.statIcon}>₹</Text><Text style={s.statValue}>₹{Number(stats.spent).toFixed(0)}</Text><Text style={s.statLabel}>Spent today</Text></Panel>
      <Panel style={s.stat}><Text style={s.statIcon}>☼</Text><Text style={s.statValue}>1%</Text><Text style={s.statLabel}>Better every day</Text></Panel>
    </View>
    <Panel>
      <Text style={s.section}>A NOTE TO SELF</Text>
      <Text style={s.quote}>“You don't need a perfect day. You just need a next step.”</Text>
      <SmallText>Take a breath. Choose what matters. Begin.</SmallText>
    </Panel>
    <Text style={s.footer}>LIFEOS  •  YOUR PERSONAL OPERATING SYSTEM</Text>
  </ScrollView></Screen>;
}
const s = StyleSheet.create({
  hero: { padding: 22, backgroundColor: "#111D2C", borderColor: "#31516A" },
  glow: { color: C.cyan, fontSize: 10, letterSpacing: 2, fontWeight: "900" },
  heroTitle: { color: C.text, fontSize: 29, fontWeight: "900", lineHeight: 34, marginTop: 13 },
  heroSub: { color: C.muted, lineHeight: 20, marginTop: 10, fontSize: 13 },
  track: { height: 7, backgroundColor: "#29384C", borderRadius: 8, marginTop: 20, overflow: "hidden" },
  fill: { height: 7, backgroundColor: C.cyan, borderRadius: 8 },
  percent: { color: C.cyan, fontSize: 10, fontWeight: "900", letterSpacing: 1.5, marginTop: 9 },
  section: { color: C.muted, fontSize: 10, fontWeight: "900", letterSpacing: 2, marginBottom: 12, marginTop: 5 },
  grid: { flexDirection: "row", flexWrap: "wrap", justifyContent: "space-between" },
  stat: { width: "48%", minHeight: 112 },
  statIcon: { color: C.violet, fontSize: 18 },
  statValue: { color: C.text, fontSize: 25, fontWeight: "900", marginTop: 8 },
  statLabel: { color: C.muted, fontSize: 12, marginTop: 2 },
  quote: { color: C.text, fontSize: 17, fontWeight: "700", lineHeight: 25, marginBottom: 8 },
  footer: { color: "#53627A", fontSize: 9, textAlign: "center", letterSpacing: 2, marginTop: 12 }
});
