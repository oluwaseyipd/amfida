"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Building2, GraduationCap } from "lucide-react";
import {
  agentRegisterSchema,
  studentRegisterSchema,
  type AgentRegisterFormValues,
  type StudentRegisterFormValues,
} from "@/lib/validations/auth";
import { cn } from "@/lib/format";
import { MOTION_TRANSITION } from "@/lib/motion";
import { Button, buttonClasses } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { SuccessState } from "@/components/ui/states";
import { useToast } from "@/components/ui/toast";

type RegisterRole = "student" | "agent";

function StudentFieldsForm({
  onSuccess,
}: {
  onSuccess: (values: StudentRegisterFormValues) => void;
}) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<StudentRegisterFormValues>({
    resolver: zodResolver(studentRegisterSchema),
    defaultValues: {
      role: "student",
      full_name: "",
      email: "",
      phone: "",
      password: "",
      university: "",
    },
  });

  return (
    <form onSubmit={handleSubmit(onSuccess)} noValidate className="space-y-4">
      <input type="hidden" {...register("role")} />

      <Input
        label="Full name"
        type="text"
        autoComplete="name"
        placeholder="e.g. Adaobi Nwosu"
        error={errors.full_name?.message}
        required
        {...register("full_name")}
      />

      <Input
        label="Email address"
        type="email"
        autoComplete="email"
        placeholder="name@university.edu.ng"
        error={errors.email?.message}
        required
        {...register("email")}
      />

      <Input
        label="Phone number"
        type="tel"
        autoComplete="tel"
        placeholder="0803 123 4567"
        error={errors.phone?.message}
        hint="Used to coordinate inspection arrival times."
        required
        {...register("phone")}
      />

      <Input
        label="University"
        type="text"
        placeholder="e.g. University of Lagos"
        error={errors.university?.message}
        required
        {...register("university")}
      />

      <Input
        label="Password"
        type="password"
        autoComplete="new-password"
        placeholder="At least 8 characters"
        error={errors.password?.message}
        hint="Use at least 8 characters."
        required
        {...register("password")}
      />

      <div className="pt-2">
        <Button
          type="submit"
          variant="primary"
          size="lg"
          fullWidth
          loading={isSubmitting}
          loadingLabel="Creating account…"
        >
          Create student account
        </Button>
      </div>
    </form>
  );
}

function AgentFieldsForm({
  onSuccess,
}: {
  onSuccess: (values: AgentRegisterFormValues) => void;
}) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<AgentRegisterFormValues>({
    resolver: zodResolver(agentRegisterSchema),
    defaultValues: {
      role: "agent",
      full_name: "",
      email: "",
      phone: "",
      password: "",
      areas_covered: "",
      agency_name: "",
    },
  });

  return (
    <form onSubmit={handleSubmit(onSuccess)} noValidate className="space-y-4">
      <input type="hidden" {...register("role")} />

      <div className="rounded-control border border-muted bg-muted p-3 text-caption text-foreground-muted">
        Agents must complete verification before submitting listings or receiving
        inspection fee payments.
      </div>

      <Input
        label="Full name"
        type="text"
        autoComplete="name"
        placeholder="e.g. Tunde Adeyemi"
        error={errors.full_name?.message}
        required
        {...register("full_name")}
      />

      <Input
        label="Email address"
        type="email"
        autoComplete="email"
        placeholder="agent@agency.com"
        error={errors.email?.message}
        required
        {...register("email")}
      />

      <Input
        label="Phone number"
        type="tel"
        autoComplete="tel"
        placeholder="0803 123 4567"
        error={errors.phone?.message}
        required
        {...register("phone")}
      />

      <Input
        label="Areas covered"
        type="text"
        placeholder="e.g. Main Gate, Akoka, Bariga"
        error={errors.areas_covered?.message}
        hint="Separate multiple areas with commas."
        required
        {...register("areas_covered")}
      />

      <Input
        label="Agency name (optional)"
        type="text"
        autoComplete="organization"
        placeholder="e.g. CampusKey Properties"
        error={errors.agency_name?.message}
        {...register("agency_name")}
      />

      <Input
        label="Password"
        type="password"
        autoComplete="new-password"
        placeholder="At least 8 characters"
        error={errors.password?.message}
        hint="Use at least 8 characters."
        required
        {...register("password")}
      />

      <div className="pt-2">
        <Button
          type="submit"
          variant="primary"
          size="lg"
          fullWidth
          loading={isSubmitting}
          loadingLabel="Creating account…"
        >
          Create agent account
        </Button>
      </div>
    </form>
  );
}

export function RegisterForm() {
  const { toast } = useToast();
  const [role, setRole] = useState<RegisterRole>("student");
  const [submitted, setSubmitted] = useState<{
    role: RegisterRole;
    fullName: string;
    email: string;
  } | null>(null);

  function handleSuccess(
    values: StudentRegisterFormValues | AgentRegisterFormValues
  ) {
    setSubmitted({
      role: values.role,
      fullName: values.full_name,
      email: values.email,
    });
    toast({
      variant: "success",
      title: "Account created (preview)",
      description:
        values.role === "agent"
          ? "Complete agent verification before publishing listings."
          : "You can now browse approved hostels and request inspections.",
    });
  }

  if (submitted) {
    return (
      <SuccessState
        title="Account created (preview)"
        description={`Welcome, ${submitted.fullName}. Registered ${submitted.email} as ${submitted.role === "agent" ? "an agent" : "a student"}. Registration is mocked until FastAPI is connected.`}
        action={
          <div className="flex flex-wrap items-center justify-center gap-3">
            {submitted.role === "agent" ? (
              <Link
                href="/agent/verification"
                className={buttonClasses({ variant: "primary" })}
              >
                Start verification
              </Link>
            ) : (
              <Link
                href="/listings"
                className={buttonClasses({ variant: "primary" })}
              >
                Browse listings
              </Link>
            )}
            <Link
              href="/login"
              className={buttonClasses({ variant: "outline" })}
            >
              Go to log in
            </Link>
          </div>
        }
      />
    );
  }

  return (
    <Card>
      <CardContent className="space-y-6 p-5 sm:p-6">
        <fieldset className="space-y-2">
          <legend className="text-small font-semibold text-foreground">
            I am registering as
          </legend>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <button
              type="button"
              aria-pressed={role === "student"}
              onClick={() => setRole("student")}
              className={cn(
                "flex min-h-14 cursor-pointer items-center gap-3 rounded-control border px-4 py-3 text-left transition-colors",
                role === "student"
                  ? "border-primary bg-muted text-primary"
                  : "border-border bg-surface text-foreground hover:bg-muted"
              )}
            >
              <GraduationCap className="h-5 w-5 shrink-0" aria-hidden="true" />
              <span className="min-w-0">
                <span className="block text-small font-semibold">Student</span>
                <span className="block text-caption text-foreground-muted">
                  Find and inspect hostels
                </span>
              </span>
            </button>

            <button
              type="button"
              aria-pressed={role === "agent"}
              onClick={() => setRole("agent")}
              className={cn(
                "flex min-h-14 cursor-pointer items-center gap-3 rounded-control border px-4 py-3 text-left transition-colors",
                role === "agent"
                  ? "border-primary bg-muted text-primary"
                  : "border-border bg-surface text-foreground hover:bg-muted"
              )}
            >
              <Building2 className="h-5 w-5 shrink-0" aria-hidden="true" />
              <span className="min-w-0">
                <span className="block text-small font-semibold">Agent</span>
                <span className="block text-caption text-foreground-muted">
                  List verified hostels
                </span>
              </span>
            </button>
          </div>
        </fieldset>

        <AnimatePresence mode="wait">
          <motion.div
            key={role}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={MOTION_TRANSITION.fast}
          >
            {role === "student" ? (
              <StudentFieldsForm onSuccess={handleSuccess} />
            ) : (
              <AgentFieldsForm onSuccess={handleSuccess} />
            )}
          </motion.div>
        </AnimatePresence>

        <p className="text-center text-small text-foreground-muted">
          Already have an account?{" "}
          <Link
            href="/login"
            className="font-semibold text-primary underline-offset-4 hover:underline"
          >
            Log in
          </Link>
        </p>
      </CardContent>
    </Card>
  );
}
