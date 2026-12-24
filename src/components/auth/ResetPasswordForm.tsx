"use client";

import { useActionState } from "react";
import { resetPassword } from "@/app/(full-width-pages)/(auth)/actions";
import AuthCard from "@/components/auth/AuthCard";
import AuthField from "@/components/auth/AuthField";
import AuthMessage from "@/components/auth/AuthMessage";
import Button from "@/components/ui/button/Button";
import { initialAuthState } from "@/lib/auth-validation";

export default function ResetPasswordForm() {
  const [state, action, isPending] = useActionState(
    resetPassword,
    initialAuthState,
  );

  return (
    <AuthCard
      title="Forgot Your Password?"
      description="Enter the email address of your account and we will send you a link to reset your password."
      backLink={{ href: "/signin", label: "Back to sign in" }}
      footer={{
        text: "Wait, I remember my password.",
        href: "/signin",
        label: "Sign In",
      }}
    >
      <form action={action} className="space-y-5">
        <AuthMessage state={state} />
        <AuthField
          name="email"
          label="Email"
          type="email"
          autoComplete="email"
          placeholder="Enter your email"
          state={state}
        />
        <Button type="submit" size="sm" className="w-full" disabled={isPending}>
          {isPending ? "Sending..." : "Send Reset Link"}
        </Button>
      </form>
    </AuthCard>
  );
}
