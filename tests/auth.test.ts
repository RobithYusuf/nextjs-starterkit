import { describe, expect, it } from "vitest";
import {
  resetPassword,
  signIn,
  signUp,
} from "@/app/(full-width-pages)/(auth)/actions";
import { initialAuthState } from "@/lib/auth-validation";

function toFormData(fields: Record<string, string | File>) {
  const formData = new FormData();
  for (const [name, value] of Object.entries(fields)) {
    formData.set(name, value);
  }
  return formData;
}

const validSignUp = {
  firstName: "Budi",
  lastName: "Santoso",
  email: "budi@example.com",
  password: "correct horse",
  terms: "on",
};

describe("auth actions", () => {
  it("requires an email address and a password to sign in", async () => {
    const state = await signIn(initialAuthState, new FormData());
    expect(state.status).toBe("error");
    expect(Object.keys(state.errors ?? {})).toEqual(["email", "password"]);
  });

  it.each(["budi", "budi@", "budi@example", "a b@example.com", "a@b..com"])(
    "rejects the email address %s",
    async (email) => {
      const state = await resetPassword(
        initialAuthState,
        toFormData({ email }),
      );
      expect(state.errors?.email).toBeDefined();
      expect(state.values?.email).toBe(email);
    },
  );

  it("never says that someone is signed in while no provider is connected", async () => {
    const state = await signIn(
      initialAuthState,
      toFormData({ email: " budi@example.com ", password: "secret" }),
    );
    expect(state.status).toBe("notice");
    expect(state.message).toContain("no authentication provider");
    expect(state.values?.email).toBe("budi@example.com");
  });

  it.each([
    ["firstName", "  "],
    ["lastName", "x".repeat(101)],
    ["password", "short"],
    ["password", "x".repeat(129)],
  ])("rejects an invalid %s on sign-up", async (field, value) => {
    const state = await signUp(
      initialAuthState,
      toFormData({ ...validSignUp, [field]: value }),
    );
    expect(Object.keys(state.errors ?? {})).toEqual([field]);
  });

  it("requires the terms to be accepted", async () => {
    const formData = toFormData(validSignUp);
    formData.delete("terms");
    const state = await signUp(initialAuthState, formData);
    expect(Object.keys(state.errors ?? {})).toEqual(["terms"]);
  });

  it("treats a file sent instead of text as an empty value", async () => {
    const state = await resetPassword(
      initialAuthState,
      toFormData({ email: new File(["x"], "x.txt") }),
    );
    expect(state.errors?.email).toBeDefined();
  });

  it("never sends the password back to the browser", async () => {
    const states = await Promise.all([
      signUp(initialAuthState, toFormData(validSignUp)),
      signUp(initialAuthState, toFormData({ ...validSignUp, terms: "" })),
      signIn(
        initialAuthState,
        toFormData({ email: "x", password: "correct horse" }),
      ),
    ]);
    expect(JSON.stringify(states)).not.toContain("correct horse");
  });
});
