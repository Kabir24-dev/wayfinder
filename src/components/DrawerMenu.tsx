import { Ionicons } from "@expo/vector-icons";
import { usePathname, useRouter } from "expo-router";
import { Alert, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useAuth } from "../context/AuthContext";
import { colors } from "../theme/colors";
import { radius, spacing } from "../theme/spacing";
import { text } from "../theme/typography";

const items = [
  { label: "Home", href: "/", icon: "home-outline" },
  { label: "Settings", href: "/settings", icon: "settings-outline" },
  { label: "About", href: "/about", icon: "information-circle-outline" },
] as const;

export default function DrawerMenu({ onClose }: { onClose: () => void }) {
  const router = useRouter();
  const pathname = usePathname();
  const insets = useSafeAreaInsets();
  const { user, signOut } = useAuth();

  function logout() {
    Alert.alert("Log out", "Do you want to log out?", [
      { text: "Cancel", style: "cancel" },
      { text: "Log out", style: "destructive", onPress: signOut },
    ]);
  }

  return (
    <View style={s.root}>
      <View style={[s.header, { paddingTop: insets.top + spacing.lg }]}>
        <View style={s.badge}><Ionicons name="compass" size={32} color={colors.accent} /></View>
        <Text style={s.title}>Wayfinder</Text>
        <Text style={s.email}>{user}</Text>
      </View>
      <ScrollView contentContainerStyle={s.list}>
        {items.map((item) => {
          const active = pathname === item.href;
          const color = active ? colors.onPrimary : colors.primary;
          return (
            <Pressable key={item.href} style={[s.item, active && { backgroundColor: colors.primary }]}
              onPress={() => { onClose(); router.navigate(item.href); }}>
              <Ionicons name={item.icon} size={22} color={color} />
              <Text style={[s.label, { color }]}>{item.label}</Text>
            </Pressable>
          );
        })}
      </ScrollView>
      <Pressable onPress={logout} style={[s.item, { margin: spacing.md, marginBottom: insets.bottom + spacing.md, backgroundColor: colors.accentTint }]}>
        <Ionicons name="log-out-outline" size={22} color={colors.accentPressed} />
        <Text style={[s.label, { color: colors.accentPressed }]}>Log out</Text>
      </Pressable>
    </View>
  );
}

const s = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.background },
  header: { backgroundColor: colors.primary, padding: spacing.lg, gap: spacing.xs, borderBottomRightRadius: 32 },
  badge: { width: 60, height: 60, borderRadius: 30, backgroundColor: colors.surface, alignItems: "center", justifyContent: "center", marginBottom: spacing.sm },
  title: { ...text.h2, color: colors.textOnDark },
  email: { ...text.bodySmall, color: colors.textOnDarkMuted },
  list: { padding: spacing.md, gap: spacing.xs },
  item: { flexDirection: "row", alignItems: "center", gap: spacing.md, padding: spacing.md, borderRadius: radius.pill },
  label: { ...text.label },
});