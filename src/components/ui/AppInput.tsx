import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import { Pressable, StyleSheet, Text, TextInput, View, type TextInputProps } from "react-native";
import { colors } from "../../theme/colors";
import { radius, spacing } from "../../theme/spacing";
import { text } from "../../theme/typography";

type Props = TextInputProps & { label: string; error?: string; icon?: keyof typeof Ionicons.glyphMap };

export default function AppInput({ label, error, icon, secureTextEntry, ...rest }: Props) {
  const [show, setShow] = useState(false);
  return (
    <View style={{ gap: spacing.xs }}>
      <Text style={s.label}>{label}</Text>
      <View style={[s.box, !!error && { borderColor: colors.error }]}>
        {icon && <Ionicons name={icon} size={20} color={colors.primary} />}
        <TextInput style={s.input} placeholderTextColor={colors.textMuted} secureTextEntry={secureTextEntry && !show} {...rest} />
        {secureTextEntry && (
          <Pressable onPress={() => setShow(!show)} hitSlop={10}>
            <Ionicons name={show ? "eye-off-outline" : "eye-outline"} size={20} color={colors.textMuted} />
          </Pressable>
        )}
      </View>
      {!!error && <Text style={s.error}>{error}</Text>}
    </View>
  );
}
const s = StyleSheet.create({
  label: { ...text.label, color: colors.textMain },
  box: { flexDirection: "row", alignItems: "center", gap: spacing.sm, backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.border, borderRadius: radius.md, paddingHorizontal: spacing.md },
  input: { flex: 1, fontFamily: text.body.fontFamily, fontSize: 16, color: colors.textMain, paddingVertical: 12 },
  error: { ...text.caption, color: colors.error },
});