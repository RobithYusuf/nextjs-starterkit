"use client";

import Link from "next/link";
import { useActionState, useState } from "react";
import { signIn } from "@/app/(full-width-pages)/(auth)/actions";
import AuthCard from "@/components/auth/AuthCard";
import AuthField from "@/components/auth/AuthField";
import AuthMessage from "@/components/auth/AuthMessage";
import SocialButtons from "@/components/auth/SocialButtons";
import Checkbox from "@/components/form/input/Checkbox";
import Button from "@/components/ui/button/Button";
import { initialAuthState } from "@/lib/auth-validation";

export default function SignInForm() {
  const [state, action, isPending] = useActionState(signIn, initialAuthState);
  const [isRemembered, setIsRemembered] = useState(false);

  return (
    <AuthCard
      title="Sign In"
      description="Enter your email and password to sign in!"
      footer={{
        text: "Don't have an account?",
        href: "/signup",
        label: "Sign Up",
      }}
    >
      <SocialButtons verb="Sign in" />
      <form action={action} className="space-y-6">
        <AuthMessage state={state} />
        <AuthField
          name="email"
          label="Email"
          type="email"
          autoComplete="email"
          placeholder="info@gmail.com"
          state={state}
        />
        <AuthField
          name="password"
          label="Password"
          type="password"
          autoComplete="current-password"
          placeholder="Enter your password"
          state={state}
        />
        <div className="flex items-center justify-between">
          <Checkbox
            name="remember"
            label="Keep me logged in"
            checked={isRemembered}
            onChange={setIsRemembered}
          />
          <Link
            href="/reset-password"
            className="text-sm text-brand-500 hover:text-brand-600 dark:text-brand-400"
          >
            Forgot password?
          </Link>
        </div>
        <Button type="submit" size="sm" className="w-full" disabled={isPending}>
          {isPending ? "Signing in..." : "Sign In"}
        </Button>
      </form>
    </AuthCard>
  );
}
