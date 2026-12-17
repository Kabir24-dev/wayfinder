import { Ionicons } from "@expo/vector-icons";
import { Stack, useLocalSearchParams, useRouter } from "expo-router";
import { Linking, ScrollView, StyleSheet, Text, View } from "react-native";
import AppButton from "../../../../components/ui/AppButton";
import { employees } from "../../../../data/employees";
import { colors } from "../../../../theme/colors";
import { radius, shadow, spacing } from "../../../../theme/spacing";
import { text } from "../../../../theme/typography";

export default function EmployeeDetails() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const person = employees.find((e) => e.id === id);

  if (!person) {
    return (
      <View style={s.content}>
        <Stack.Screen options={{ title: "Not found" }} />
        <Ionicons name="search" size={64} color={colors.accent} style={{ alignSelf: "center" }} />
        <Text style={s.role}>There is no employee with id {id}.</Text>
        <AppButton title="Back to list" icon="arrow-back" onPress={() => router.dismissTo("/employees")} />
      </View>
    );
  }

  const rows = [
    { icon: "briefcase-outline", value: person.role },
    { icon: "business-outline", value: person.department },
    { icon: "mail-outline", value: person.email },
  ] as const;

  return (
    <ScrollView contentContainerStyle={s.content}>
      <Stack.Screen options={{ title: person.name }} />
      <View style={s.hero}>
        <View style={s.avatar}><Text style={s.initial}>{person.name[0]}</Text></View>
        <Text style={s.name}>{person.name}</Text>
      </View>
      <View style={s.card}>
        {rows.map((r) => (
          <View key={r.icon} style={s.row}>
            <Ionicons name={r.icon} size={22} color={colors.primary} />
            <Text style={s.value}>{r.value}</Text>
          </View>
        ))}
      </View>
      <AppButton title="Send email" icon="paper-plane-outline" onPress={() => Linking.openURL(`mailto:${person.email}`)} />
    </ScrollView>
  );
}

const s = StyleSheet.create({
  content: { padding: spacing.lg, gap: spacing.md },
  hero: { alignItems: "center", gap: spacing.sm, backgroundColor: colors.primary, borderRadius: radius.lg, padding: spacing.lg },
  avatar: { width: 84, height: 84, borderRadius: 42, backgroundColor: colors.surface, alignItems: "center", justifyContent: "center" },
  initial: { ...text.h1, color: colors.accent },
  name: { ...text.h2, color: colors.textOnDark },
  card: { backgroundColor: colors.surface, borderRadius: radius.lg, padding: spacing.lg, gap: spacing.md, ...shadow.card },
  row: { flexDirection: "row", alignItems: "center", gap: spacing.md },
  value: { ...text.body, color: colors.textMain, flex: 1 },
  role: { ...text.body, color: colors.textMuted, textAlign: "center" },
});