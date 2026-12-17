import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import PersonRow from "../../../components/PersonRow";
import { useAuth } from "../../../context/AuthContext";
import { employees } from "../../../data/employees";
import { colors } from "../../../theme/colors";
import { radius, shadow, spacing } from "../../../theme/spacing";
import { text } from "../../../theme/typography";

const cards = [
  { dept: "All", icon: "people" }, { dept: "Design", icon: "color-palette" },
  { dept: "Engineering", icon: "code-slash" }, { dept: "HR", icon: "heart" },
] as const;

export default function Dashboard() {
  const router = useRouter();
  const { user } = useAuth();
  return (
    <ScrollView contentContainerStyle={s.content}>
      <View style={s.hero}>
        <Ionicons name="compass" size={44} color={colors.onPrimary} />
        <View style={{ flex: 1 }}>
          <Text style={s.hello}>Welcome</Text>
          <Text style={s.user}>{user}</Text>
        </View>
      </View>
      <View style={s.grid}>
        {cards.map((c) => (
          <Pressable key={c.dept} style={s.stat} onPress={() => router.navigate({ pathname: "/employees", params: { dept: c.dept } })}>
            <Ionicons name={c.icon} size={26} color={colors.accent} />
            <Text style={s.count}>{employees.filter((e) => c.dept === "All" || e.department === c.dept).length}</Text>
            <Text style={s.muted}>{c.dept}</Text>
          </Pressable>
        ))}
      </View>
      <Text style={s.heading}>Newest people</Text>
      {employees.slice(-3).reverse().map((e) => (
        <PersonRow key={e.id} person={e} onPress={() => router.push({ pathname: "/employees/[id]", params: { id: e.id } }, { withAnchor: true })} />
      ))}
    </ScrollView>
  );
}
const s = StyleSheet.create({
  content: { padding: spacing.lg, gap: spacing.md },
  hero: { flexDirection: "row", alignItems: "center", gap: spacing.md, backgroundColor: colors.primary, borderRadius: radius.lg, padding: spacing.lg },
  hello: { ...text.h2, color: colors.textOnDark },
  user: { ...text.bodySmall, color: colors.textOnDarkMuted },
  grid: { flexDirection: "row", flexWrap: "wrap", justifyContent: "space-between", rowGap: spacing.md },
  stat: { width: "48%", backgroundColor: colors.surface, borderRadius: radius.lg, padding: spacing.md, ...shadow.card },
  count: { ...text.h1, color: colors.textMain },
  muted: { ...text.label, color: colors.textMuted },
  heading: { ...text.h3, color: colors.textMain },
});