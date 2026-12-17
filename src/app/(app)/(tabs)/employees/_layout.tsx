import { Stack } from "expo-router";
import MenuButton from "../../../../components/MenuButton";
import { stackScreenOptions } from "../../../../theme/navigation";

// Keeps the list underneath, even when a link opens a detail page directly
export const unstable_settings = { initialRouteName: "index" };

export default function EmployeesLayout() {
  return (
    <Stack screenOptions={stackScreenOptions}>
      <Stack.Screen name="index" options={{ title: "Employees", headerLeft: () => <MenuButton /> }} />
      <Stack.Screen name="[id]" options={{ title: "Details" }} />
    </Stack>
  );
}