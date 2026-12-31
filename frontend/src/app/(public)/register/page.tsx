import type { Metadata } from "next";
import { RegisterForm } from "@/components/features/register-form";

export const metadata: Metadata = {
  title: "Create account",
  description:
    "Register on Amfida as a student looking for hostels or an agent listing verified hostels.",
};

export default function RegisterPage() {
  return (
    <div className="mx-auto w-full max-w-lg space-y-6 px-4 py-10 sm:px-6 sm:py-14">
      <header className="space-y-1 text-center">
        <h1 className="font-heading text-h1 font-bold text-primary">
          Create your account
        </h1>
        <p className="text-small text-foreground-muted">
          Choose whether you are registering as a student or a hostel agent.
        </p>
      </header>

      <RegisterForm />
    </div>
  );
}
