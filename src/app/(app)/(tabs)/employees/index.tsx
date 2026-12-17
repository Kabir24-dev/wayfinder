import { useLocalSearchParams, useRouter } from "expo-router";
import { FlatList, Pressable, StyleSheet, Text, View } from "react-native";
import PersonRow from "../../../../components/PersonRow";
import { employees } from "../../../../data/employees";
import { colors } from "../../../../theme/colors";
import { radius, spacing } from "../../../../theme/spacing";
import { text } from "../../../../theme/typography";

export default function EmployeeList() {
  const router = useRouter();
  const { dept = "All" } = useLocalSearchParams<{ dept?: string }>();
  return (
    <FlatList
      data={employees.filter((e) => dept === "All" || e.department === dept)}
      keyExtractor={(e) => e.id}
      contentContainerStyle={{ padding: spacing.lg, gap: spacing.md }}
      ListHeaderComponent={
        <View style={s.filters}>
          {["All", "Design", "Engineering", "HR"].map((f) => (
            <Pressable key={f} onPress={() => router.setParams({ dept: f })} style={[s.chip, dept === f && { backgroundColor: colors.primary }]}>
              <Text style={[text.label, { color: dept === f ? colors.onPrimary : colors.primary }]}>{f}</Text>
            </Pressable>
          ))}
        </View>
      }
      renderItem={({ item }) => (
        <PersonRow person={item} onPress={() => router.push({ pathname: "/employees/[id]", params: { id: item.id } })} />
      )}
    />
  );
}
const s = StyleSheet.create({
  filters: { flexDirection: "row", flexWrap: "wrap", gap: spacing.sm },
  chip: { backgroundColor: colors.primaryTint, borderRadius: radius.pill, paddingVertical: spacing.sm, paddingHorizontal: spacing.md },
});