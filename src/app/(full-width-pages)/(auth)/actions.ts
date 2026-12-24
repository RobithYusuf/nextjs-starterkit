"use server";

import {
  type AuthFormState,
  validateResetPassword,
  validateSignIn,
  validateSignUp,
} from "@/lib/auth-validation";

/*
 * TODO(auth): connect your auth provider here (Auth.js, Better Auth, Supabase,
 * your own API, ...). The forms already validate their input on the server and
 * show whatever these actions return. Checklist:
 *
 * - Hash passwords with a slow algorithm (argon2id, scrypt or bcrypt).
 * - Keep the session in an HttpOnly, Secure, SameSite cookie.
 * - Rate limit these actions; they are public endpoints.
 * - Return the same message for a wrong email and a wrong password.
 * - Return your session user from `getCurrentUser()` in `src/lib/auth.ts`.
 */
function notConnected(values?: AuthFormState["values"]): AuthFormState {
  return {
    status: "notice",
    message:
      "This is a demo: no authentication provider is connected yet. Nothing was sent or saved.",
    values,
  };
}

export async function signIn(
  _state: AuthFormState,
  formData: FormData,
): Promise<AuthFormState> {
  const result = validateSignIn(formData);
  if (!result.success) {
    return { status: "error", errors: result.errors, values: result.values };
  }

  // TODO(auth): check the credentials, create a session, then redirect("/").
  const { email } = result.data;
  return notConnected({ email });
}

export async function signInWithProvider(): Promise<AuthFormState> {
  // TODO(auth): start the OAuth flow of the `provider` field in the form data.
  // Accept only the providers you support.
  return notConnected();
}

export async function signUp(
  _state: AuthFormState,
  formData: FormData,
): Promise<AuthFormState> {
  const result = validateSignUp(formData);
  if (!result.success) {
    return { status: "error", errors: result.errors, values: result.values };
  }

  // TODO(auth): create the account and a session, then redirect("/").
  const { firstName, lastName, email } = result.data;
  return notConnected({ firstName, lastName, email });
}

export async function resetPassword(
  _state: AuthFormState,
  formData: FormData,
): Promise<AuthFormState> {
  const result = validateResetPassword(formData);
  if (!result.success) {
    return { status: "error", errors: result.errors, values: result.values };
  }

  // TODO(auth): send the reset link. Answer the same way whether or not the
  // address has an account, so nobody can find out who is registered.
  const { email } = result.data;
  return notConnected({ email });
}
