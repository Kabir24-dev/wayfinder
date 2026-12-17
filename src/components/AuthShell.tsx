import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import type { ReactNode } from "react";
import { KeyboardAvoidingView, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { colors } from "../theme/colors";
import { radius, shadow, spacing } from "../theme/spacing";
import { text } from "../theme/typography";

type Props = { title: string; subtitle: string; icon: keyof typeof Ionicons.glyphMap; back?: boolean; children: ReactNode };

export default function AuthShell({ title, subtitle, icon, back, children }: Props) {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  return (
    <KeyboardAvoidingView style={{ flex: 1, backgroundColor: colors.background }} behavior="padding">
      <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={{ paddingBottom: insets.bottom + spacing.lg }}>
        <View style={[s.hero, { paddingTop: insets.top + spacing.lg }]}>
          {back && (
            <Pressable onPress={() => router.back()} hitSlop={12} style={{ alignSelf: "flex-start" }}>
              <Ionicons name="arrow-back" size={24} color={colors.onPrimary} />
            </Pressable>
          )}
          <View style={s.badge}><Ionicons name={icon} size={38} color={colors.accent} /></View>
          <Text style={s.title}>{title}</Text>
          <Text style={s.sub}>{subtitle}</Text>
        </View>
        <View style={s.card}>{children}</View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
const s = StyleSheet.create({
  hero: { backgroundColor: colors.primary, alignItems: "center", paddingHorizontal: spacing.lg, paddingBottom: 56, gap: spacing.xs, borderBottomLeftRadius: 36, borderBottomRightRadius: 36 },
  badge: { width: 76, height: 76, borderRadius: 38, backgroundColor: colors.surface, alignItems: "center", justifyContent: "center", marginBottom: spacing.sm },
  title: { ...text.h1, color: colors.textOnDark },
  sub: { ...text.bodySmall, color: colors.textOnDarkMuted, textAlign: "center" },
  card: { marginTop: -32, marginHorizontal: spacing.md, backgroundColor: colors.surface, borderRadius: radius.lg, padding: spacing.lg, gap: spacing.md, ...shadow.card },
});