import { useRouter } from "expo-router";
import InfoScreen from "../../components/InfoScreen";
import AppButton from "../../components/ui/AppButton";
import { useAuth } from "../../context/AuthContext";

export default function Settings() {
  const router = useRouter();
  const { user } = useAuth();

  return (
    <InfoScreen title="Your account" lines={[`Signed in as ${user}`]}>
      <AppButton title="Help" onPress={() => router.navigate("/help")} />
      <AppButton title="Contact us" onPress={() => router.navigate("/contact")} />
    </InfoScreen>
  );
}