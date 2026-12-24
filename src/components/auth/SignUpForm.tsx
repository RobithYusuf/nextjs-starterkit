"use client";

import { useActionState, useState } from "react";
import { signUp } from "@/app/(full-width-pages)/(auth)/actions";
import AuthCard from "@/components/auth/AuthCard";
import AuthField from "@/components/auth/AuthField";
import AuthMessage from "@/components/auth/AuthMessage";
import SocialButtons from "@/components/auth/SocialButtons";
import Checkbox from "@/components/form/input/Checkbox";
import Button from "@/components/ui/button/Button";
import {
  initialAuthState,
  NAME_MAX_LENGTH,
  PASSWORD_MAX_LENGTH,
  PASSWORD_MIN_LENGTH,
} from "@/lib/auth-validation";

export default function SignUpForm() {
  const [state, action, isPending] = useActionState(signUp, initialAuthState);
  const [hasAcceptedTerms, setHasAcceptedTerms] = useState(false);

  return (
    <AuthCard
      title="Sign Up"
      description="Enter your email and password to sign up!"
      footer={{
        text: "Already have an account?",
        href: "/signin",
        label: "Sign In",
      }}
    >
      <SocialButtons verb="Sign up" />
      <form action={action} className="space-y-5">
        <AuthMessage state={state} />
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <AuthField
            name="firstName"
            label="First Name"
            autoComplete="given-name"
            placeholder="Enter your first name"
            maxLength={NAME_MAX_LENGTH}
            state={state}
          />
          <AuthField
            name="lastName"
            label="Last Name"
            autoComplete="family-name"
            placeholder="Enter your last name"
            maxLength={NAME_MAX_LENGTH}
            state={state}
          />
        </div>
        <AuthField
          name="email"
          label="Email"
          type="email"
          autoComplete="email"
          placeholder="Enter your email"
          state={state}
        />
        <AuthField
          name="password"
          label="Password"
          type="password"
          autoComplete="new-password"
          placeholder="Enter your password"
          minLength={PASSWORD_MIN_LENGTH}
          maxLength={PASSWORD_MAX_LENGTH}
          hint={`At least ${PASSWORD_MIN_LENGTH} characters.`}
          state={state}
        />
        <div>
          <div className="flex items-start gap-3">
            <Checkbox
              id="terms"
              name="terms"
              required
              checked={hasAcceptedTerms}
              onChange={setHasAcceptedTerms}
              aria-describedby={state.errors?.terms ? "terms-error" : undefined}
            />
            <label
              htmlFor="terms"
              className="font-normal text-gray-500 dark:text-gray-400"
            >
              By creating an account means you agree to the{" "}
              <span className="text-gray-800 dark:text-white/90">
                Terms and Conditions,
              </span>{" "}
              and our{" "}
              <span className="text-gray-800 dark:text-white">
                Privacy Policy
              </span>
            </label>
          </div>
          {state.errors?.terms && (
            <p id="terms-error" className="mt-1.5 text-xs text-error-500">
              {state.errors.terms}
            </p>
          )}
        </div>
        <Button type="submit" size="sm" className="w-full" disabled={isPending}>
          {isPending ? "Creating account..." : "Sign Up"}
        </Button>
      </form>
    </AuthCard>
  );
}
