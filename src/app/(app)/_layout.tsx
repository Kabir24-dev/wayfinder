import { Drawer } from "expo-router/drawer";
import DrawerMenu from "../../components/DrawerMenu";
import { stackScreenOptions } from "../../theme/navigation";

export default function AppLayout() {
  return (
    <Drawer
      screenOptions={{
        headerStyle: stackScreenOptions.headerStyle,
        headerTintColor: stackScreenOptions.headerTintColor,
        headerTitleStyle: stackScreenOptions.headerTitleStyle,
      }}
      drawerContent={(props) => (
        <DrawerMenu onClose={() => props.navigation.closeDrawer()} />
      )}
    >
      <Drawer.Screen name="(tabs)" options={{ headerShown: false }} />
      <Drawer.Screen name="settings" options={{ title: "Settings" }} />
      <Drawer.Screen name="about" options={{ title: "About us" }} />
      <Drawer.Screen name="contact" options={{ title: "Contact" }} />
    </Drawer>
  );
}