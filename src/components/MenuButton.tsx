import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "expo-router";
import { Pressable } from "react-native";
import { colors } from "../theme/colors";
import { spacing } from "../theme/spacing";

type Nav = {
  openDrawer?: () => void;
  getParent: () => Nav | undefined;
};

export default function MenuButton() {
  const navigation = useNavigation();

  function openMenu() {
    // Start here and go up until a navigator can open a drawer
    let current = navigation as unknown as Nav | undefined;
    while (current && !current.openDrawer) {
      current = current.getParent();
    }

    if (current?.openDrawer) current.openDrawer();
    else console.log("No drawer found above this screen");
  }

  return (
    <Pressable
      style={{ paddingRight: spacing.md, paddingLeft: spacing.xs }}
      onPress={openMenu}
    >
      <Ionicons name="menu" size={26} color={colors.onPrimary} />
    </Pressable>
  );
}