import { useRouter } from "expo-router";
import { useState } from "react";
import AuthShell from "../../components/AuthShell";
import AppButton from "../../components/ui/AppButton";
import AppInput from "../../components/ui/AppInput";

export default function ForgotPassword() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);

  function send() {
    if (!email.includes("@")) return setError("Enter a valid email");
    setSent(true);
  }

  return (
    <AuthShell back icon={sent ? "mail-open" : "key"} title={sent ? "Check your email" : "Reset password"} subtitle={sent ? `A reset link would be sent to ${email}` : "Enter the email you sign in with"}>
      {sent ? (
        <AppButton title="Done" icon="checkmark" onPress={() => router.back()} />
      ) : (
        <>
          <AppInput label="Email" icon="mail-outline" value={email} onChangeText={setEmail} keyboardType="email-address" autoCapitalize="none" error={error} />
          <AppButton title="Send link" icon="paper-plane-outline" onPress={send} />
        </>
      )}
    </AuthShell>
  );
}