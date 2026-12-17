import { useRouter } from "expo-router";
import { useState } from "react";
import { Alert } from "react-native";
import AuthShell from "../../components/AuthShell";
import AppButton from "../../components/ui/AppButton";
import AppInput from "../../components/ui/AppInput";
import { useAuth } from "../../context/AuthContext";

export default function Login() {
  const router = useRouter();
  const { signIn } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [tried, setTried] = useState(false);
  const emailError = email.includes("@") ? "" : "Enter a valid email";
  const passError = password.length >= 6 ? "" : "At least 6 characters";

  async function submit() {
    setTried(true);
    if (emailError || passError) return;
    try { await signIn(email.trim()); }
    catch { Alert.alert("Could not sign in", "Please try again."); }
  }

  return (
    <AuthShell icon="compass" title="Wayfinder" subtitle="Sign in to find your team">
      <AppInput label="Email" icon="mail-outline" value={email} onChangeText={setEmail} placeholder="you@example.com" keyboardType="email-address" autoCapitalize="none" error={tried ? emailError : ""} />
      <AppInput label="Password" icon="lock-closed-outline" value={password} onChangeText={setPassword} placeholder="Your password" secureTextEntry error={tried ? passError : ""} />
      <AppButton title="Sign in" icon="log-in-outline" onPress={submit} />
      <AppButton title="Forgot password?" icon="key-outline" outline onPress={() => router.push("/forgot-password")} />
      <AppButton title="Create account" icon="person-add-outline" outline onPress={() => router.push("/register")} />
    </AuthShell>
  );
}