import { Ionicons } from "@expo/vector-icons";
import type { ReactNode } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { colors } from "../theme/colors";
import { radius, shadow, spacing } from "../theme/spacing";
import { text } from "../theme/typography";

type Props = { title: string; lines: string[]; children?: ReactNode };

const icons: Record<string, keyof typeof Ionicons.glyphMap> = {
  "Your account": "settings",
  Wayfinder: "compass",
  "Contact us": "mail",
  Help: "help-buoy",
};

export default function InfoScreen({ title, lines, children }: Props) {
  return (
    <ScrollView contentContainerStyle={s.content}>
      <View style={s.card}>
        <View style={s.badge}>
          <Ionicons name={icons[title] ?? "information-circle"} size={40} color={colors.primary} />
        </View>
        <Text style={s.title}>{title}</Text>
        {lines.map((line) => <Text key={line} style={s.line}>{line}</Text>)}
      </View>
      {children}
    </ScrollView>
  );
}

const s = StyleSheet.create({
  content: { padding: spacing.lg, gap: spacing.md },
  card: { alignItems: "center", backgroundColor: colors.surface, borderRadius: radius.lg, padding: spacing.lg, gap: spacing.sm, ...shadow.card },
  badge: { width: 80, height: 80, borderRadius: 40, backgroundColor: colors.primaryTint, alignItems: "center", justifyContent: "center" },
  title: { ...text.h2, color: colors.textMain },
  line: { ...text.body, color: colors.textMuted, textAlign: "center" },
});