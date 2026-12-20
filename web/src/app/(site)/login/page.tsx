import { pageMetadata } from "@/lib/seo";
import AuthShell from "@/components/auth/AuthShell";
import LoginForm from "@/components/auth/LoginForm";

export const metadata = pageMetadata({
  title: "Log in",
  description: "Log in to your StartupHealer account to manage your startup profile and services.",
  path: "/login",
  noindex: true,
});

// Same login box as the header popup, shown in-page (protected pages redirect here with ?next=…).
export default function LoginPage() {
  return (
    <AuthShell>
      <LoginForm idPrefix="lgp" titleTag="h1" />
    </AuthShell>
  );
}
