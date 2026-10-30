import React from "react";
import { Pressable, StyleSheet, Text, TextInput, View, type TextInputProps } from "react-native";
import { C } from "./theme";

export function Screen({ children }: React.PropsWithChildren) {
  return <View style={s.screen}>{children}</View>;
}
export function Heading({ title, subtitle }: { title: string; subtitle?: string }) {
  return <View style={{ marginBottom: 22 }}>
    <Text style={s.kicker}>L I F E O S  /  PERSONAL SYSTEM</Text>
    <Text style={s.heading}>{title}</Text>
    {subtitle ? <Text style={s.subtitle}>{subtitle}</Text> : null}
  </View>;
}
export function Panel({ children, style }: React.PropsWithChildren<{ style?: object }>) {
  return <View style={[s.panel, style]}>{children}</View>;
}
export function Label({ children }: React.PropsWithChildren) {
  return <Text style={s.label}>{children}</Text>;
}
export function Action({ title, onPress, secondary = false }: { title: string; onPress: () => void; secondary?: boolean }) {
  return <Pressable onPress={onPress} style={[s.action, secondary && s.secondary]}>
    <Text style={[s.actionText, secondary && { color: C.cyan }]}>{title}</Text>
  </Pressable>;
}
export function Field(props: TextInputProps) {
  return <TextInput placeholderTextColor={C.muted} {...props} style={[s.field, props.style]} />;
}
export function SmallText({ children }: React.PropsWithChildren) {
  return <Text style={s.small}>{children}</Text>;
}
const s = StyleSheet.create({
  screen: { flex: 1, backgroundColor: C.bg, paddingHorizontal: 20, paddingTop: 22 },
  kicker: { color: C.cyan, fontSize: 10, letterSpacing: 2, marginBottom: 10, fontWeight: "800" },
  heading: { color: C.text, fontSize: 32, fontWeight: "800", letterSpacing: -1 },
  subtitle: { color: C.muted, fontSize: 14, marginTop: 6, lineHeight: 21 },
  panel: { backgroundColor: C.panel, borderWidth: 1, borderColor: C.line, borderRadius: 20, padding: 16, marginBottom: 14 },
  label: { color: C.muted, fontSize: 12, fontWeight: "700", letterSpacing: 1, textTransform: "uppercase", marginBottom: 10 },
  action: { backgroundColor: C.cyan, paddingVertical: 13, paddingHorizontal: 16, borderRadius: 14, alignItems: "center" },
  secondary: { backgroundColor: C.panel2, borderWidth: 1, borderColor: C.line },
  actionText: { color: C.bg, fontWeight: "800", fontSize: 14 },
  field: { backgroundColor: C.panel2, borderColor: C.line, borderWidth: 1, borderRadius: 13, padding: 14, color: C.text, fontSize: 15, marginBottom: 10 },
  small: { color: C.muted, fontSize: 12, lineHeight: 18 }
});
