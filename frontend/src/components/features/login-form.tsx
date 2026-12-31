"use client";

import { useState } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  loginSchema,
  type LoginFormValues,
} from "@/lib/validations/auth";
import { Button, buttonClasses } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { SuccessState } from "@/components/ui/states";
import { useToast } from "@/components/ui/toast";

export function LoginForm() {
  const { toast } = useToast();
  const [signedInEmail, setSignedInEmail] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  function onSubmit(values: LoginFormValues) {
    setSignedInEmail(values.email);
    toast({
      variant: "success",
      title: "Signed in (preview)",
      description: "Real authentication connects when FastAPI is integrated.",
    });
  }

  if (signedInEmail) {
    return (
      <SuccessState
        title="You are signed in (preview)"
        description={`Signed in as ${signedInEmail}. Authentication is mocked until the FastAPI backend is connected.`}
        action={
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/bookings"
              className={buttonClasses({ variant: "primary" })}
            >
              Go to my bookings
            </Link>
            <Link
              href="/listings"
              className={buttonClasses({ variant: "outline" })}
            >
              Browse listings
            </Link>
          </div>
        }
      />
    );
  }

  return (
    <Card>
      <CardContent className="p-5 sm:p-6">
        <form
          onSubmit={handleSubmit(onSubmit)}
          noValidate
          className="space-y-4"
        >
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
            label="Password"
            type="password"
            autoComplete="current-password"
            placeholder="At least 8 characters"
            error={errors.password?.message}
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
              loadingLabel="Signing in…"
            >
              Log in
            </Button>
          </div>

          <p className="text-center text-small text-foreground-muted">
            New to Amfida?{" "}
            <Link
              href="/register"
              className="font-semibold text-primary underline-offset-4 hover:underline"
            >
              Create an account
            </Link>
          </p>
        </form>
      </CardContent>
    </Card>
  );
}
