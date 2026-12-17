import { useRouter } from "expo-router";
import { useState } from "react";
import { Alert } from "react-native";
import AuthShell from "../../components/AuthShell";
import AppButton from "../../components/ui/AppButton";
import AppInput from "../../components/ui/AppInput";

export default function Register() {
  const router = useRouter();
  const [f, setF] = useState({ name: "", email: "", password: "", confirm: "" });
  const [tried, setTried] = useState(false);
  const set = (key: keyof typeof f) => (value: string) => setF({ ...f, [key]: value });
  const errors = {
    name: f.name.trim() ? "" : "Enter your name",
    email: f.email.includes("@") ? "" : "Enter a valid email",
    password: f.password.length >= 6 ? "" : "At least 6 characters",
    confirm: f.confirm && f.confirm === f.password ? "" : "Passwords do not match",
  };
  const show = (key: keyof typeof f) => (tried ? errors[key] : "");

  function submit() {
    setTried(true);
    if (Object.values(errors).some(Boolean)) return;
    Alert.alert("Details look good", "Practice app: no account is saved. You can sign in now.");
    router.dismissTo("/login");
  }

  return (
    <AuthShell back icon="person-add" title="Create account" subtitle="Join your team on Wayfinder">
      <AppInput label="Name" icon="person-outline" value={f.name} onChangeText={set("name")} error={show("name")} />
      <AppInput label="Email" icon="mail-outline" value={f.email} onChangeText={set("email")} keyboardType="email-address" autoCapitalize="none" error={show("email")} />
      <AppInput label="Password" icon="lock-closed-outline" value={f.password} onChangeText={set("password")} secureTextEntry error={show("password")} />
      <AppInput label="Confirm password" icon="shield-checkmark-outline" value={f.confirm} onChangeText={set("confirm")} secureTextEntry error={show("confirm")} />
      <AppButton title="Register" icon="checkmark-circle-outline" onPress={submit} />
    </AuthShell>
  );
}