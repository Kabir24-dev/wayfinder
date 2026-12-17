import { Ionicons } from "@expo/vector-icons";
import { Pressable, StyleSheet, Text } from "react-native";
import { colors } from "../../theme/colors";
import { radius, spacing } from "../../theme/spacing";
import { text } from "../../theme/typography";

type Props = { title: string; onPress: () => void; icon?: keyof typeof Ionicons.glyphMap; outline?: boolean };

export default function AppButton({ title, onPress, icon, outline }: Props) {
  const color = outline ? colors.primary : colors.onPrimary;
  return (
    <Pressable onPress={onPress} style={({ pressed }) => [s.button, outline && s.outline, pressed && { opacity: 0.8 }]}>
      {icon && <Ionicons name={icon} size={20} color={color} />}
      <Text style={[text.button, { color }]}>{title}</Text>
    </Pressable>
  );
}
const s = StyleSheet.create({
  button: { flexDirection: "row", gap: spacing.sm, justifyContent: "center", alignItems: "center", backgroundColor: colors.primary, borderRadius: radius.pill, borderWidth: 1.5, borderColor: colors.primary, paddingVertical: 14 },
  outline: { backgroundColor: "transparent" },
});