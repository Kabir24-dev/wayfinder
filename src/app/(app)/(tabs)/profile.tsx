import { Ionicons } from "@expo/vector-icons";
import { StyleSheet, Text, View } from "react-native";
import AppButton from "../../../components/ui/AppButton";
import { useAuth } from "../../../context/AuthContext";
import { colors } from "../../../theme/colors";
import { radius, shadow, spacing } from "../../../theme/spacing";
import { text } from "../../../theme/typography";

export default function Profile() {
  const { user, signOut } = useAuth();
  return (
    <View style={{ padding: spacing.lg, gap: spacing.md }}>
      <View style={s.card}>
        <Ionicons name="person-circle" size={96} color={colors.primary} />
        <Text style={[text.bodySmall, { color: colors.textMuted }]}>Signed in as</Text>
        <Text style={[text.h3, { color: colors.textMain }]}>{user}</Text>
      </View>
      <AppButton title="Log out" icon="log-out-outline" onPress={signOut} />
    </View>
  );
}
const s = StyleSheet.create({
  card: { alignItems: "center", backgroundColor: colors.surface, borderRadius: radius.lg, padding: spacing.lg, ...shadow.card },
});