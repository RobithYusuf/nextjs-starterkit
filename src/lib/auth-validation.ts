/** State shared between the auth server actions and their forms. */
export type AuthFormState = {
  status: "idle" | "error" | "notice";
  message?: string;
  /** Validation message per field name. */
  errors?: Partial<Record<string, string>>;
  /** What the visitor typed, to refill the form. Never contains passwords. */
  values?: Partial<Record<string, string>>;
};

export const initialAuthState: AuthFormState = { status: "idle" };

export const PASSWORD_MIN_LENGTH = 8;
/** An upper limit stops huge inputs from keeping a password hash busy. */
export const PASSWORD_MAX_LENGTH = 128;
export const NAME_MAX_LENGTH = 100;
const EMAIL_MAX_LENGTH = 254;

type Fields = Record<string, string>;
type Result =
  | { success: true; data: Fields }
  | { success: false; errors: Fields; values: Fields };

function read(formData: FormData, name: string): string {
  const value = formData.get(name);
  // A forged request can send a file instead of text.
  return typeof value === "string" ? value : "";
}

function checkEmail(email: string): string | undefined {
  if (!email) return "Enter your email address.";
  if (
    email.length > EMAIL_MAX_LENGTH ||
    !/^[^\s@]+@[^\s@.]+(\.[^\s@.]+)+$/.test(email)
  ) {
    return "Enter a valid email address.";
  }
}

function checkName(name: string, label: string): string | undefined {
  if (!name) return `Enter your ${label}.`;
  if (name.length > NAME_MAX_LENGTH) {
    return `Use at most ${NAME_MAX_LENGTH} characters.`;
  }
}

function checkNewPassword(password: string): string | undefined {
  if (
    password.length < PASSWORD_MIN_LENGTH ||
    password.length > PASSWORD_MAX_LENGTH
  ) {
    return `Use ${PASSWORD_MIN_LENGTH} to ${PASSWORD_MAX_LENGTH} characters.`;
  }
}

function toResult(
  data: Fields,
  checks: Record<string, string | undefined>,
): Result {
  const errors = Object.fromEntries(
    Object.entries(checks).filter((entry): entry is [string, string] =>
      Boolean(entry[1]),
    ),
  );
  if (Object.keys(errors).length === 0) return { success: true, data };

  const values = { ...data };
  delete values.password;
  return { success: false, errors, values };
}

export function validateSignIn(formData: FormData): Result {
  const email = read(formData, "email").trim();
  const password = read(formData, "password");
  return toResult(
    { email, password },
    {
      email: checkEmail(email),
      // Do not reveal the password rules here; just require a value.
      password:
        password && password.length <= PASSWORD_MAX_LENGTH
          ? undefined
          : "Enter your password.",
    },
  );
}

export function validateSignUp(formData: FormData): Result {
  const firstName = read(formData, "firstName").trim();
  const lastName = read(formData, "lastName").trim();
  const email = read(formData, "email").trim();
  const password = read(formData, "password");
  return toResult(
    { firstName, lastName, email, password },
    {
      firstName: checkName(firstName, "first name"),
      lastName: checkName(lastName, "last name"),
      email: checkEmail(email),
      password: checkNewPassword(password),
      terms: read(formData, "terms")
        ? undefined
        : "Accept the terms to create an account.",
    },
  );
}

export function validateResetPassword(formData: FormData): Result {
  const email = read(formData, "email").trim();
  return toResult({ email }, { email: checkEmail(email) });
}
