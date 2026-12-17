import { Ionicons } from "@expo/vector-icons";
import { Pressable, StyleSheet, Text, View } from "react-native";
import type { Employee } from "../data/employees";
import { colors } from "../theme/colors";
import { radius, shadow, spacing } from "../theme/spacing";
import { text } from "../theme/typography";

export default function PersonRow({ person, onPress }: { person: Employee; onPress: () => void }) {
  return (
    <Pressable style={s.row} onPress={onPress}>
      <View style={s.avatar}><Text style={s.initial}>{person.name[0]}</Text></View>
      <View style={{ flex: 1 }}>
        <Text style={s.name}>{person.name}</Text>
        <Text style={s.role}>{person.role}</Text>
      </View>
      <Ionicons name="chevron-forward" size={20} color={colors.textMuted} />
    </Pressable>
  );
}
const s = StyleSheet.create({
  row: { flexDirection: "row", alignItems: "center", gap: spacing.md, backgroundColor: colors.surface, borderRadius: radius.lg, padding: spacing.md, ...shadow.card },
  avatar: { width: 46, height: 46, borderRadius: 23, backgroundColor: colors.primaryTint, alignItems: "center", justifyContent: "center" },
  initial: { ...text.h3, color: colors.primary },
  name: { ...text.h3, color: colors.textMain },
  role: { ...text.bodySmall, color: colors.textMuted },
});