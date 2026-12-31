import type { Metadata } from "next";
import { LoginForm } from "@/components/features/login-form";

export const metadata: Metadata = {
  title: "Log in",
  description: "Sign in to your Amfida student, agent, or admin account.",
};

export default function LoginPage() {
  return (
    <div className="mx-auto w-full max-w-md space-y-6 px-4 py-10 sm:px-6 sm:py-14">
      <header className="space-y-1 text-center">
        <h1 className="font-heading text-h1 font-bold text-primary">Log in</h1>
        <p className="text-small text-foreground-muted">
          Enter your email and password to access your Amfida account.
        </p>
      </header>

      <LoginForm />
    </div>
  );
}
