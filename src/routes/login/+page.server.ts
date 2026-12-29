import { fail, redirect } from "@sveltejs/kit";
import type { Actions } from "./$types";
import type { PageServerLoad } from "./$types";
import { auth } from "#lib/server/auth.ts";
import { APIError } from "better-auth/api";

const parseEntry = (input: FormDataEntryValue | null): string =>
  input instanceof File ? input.name : (input ?? "");

export const load: PageServerLoad = (event) => {
  if (event.locals.user) {
    return redirect(302, "/projekt");
  }
  return {};
};
const errorAlert: Record<string, string> = {
  INVALID_EMAIL_OR_PASSWORD: "Email lub hasło nieprawidłowe",
  PASSWORD_TOO_SHORT: "Za krótkie hasło",
  USER_ALREADY_EXISTS_USE_ANOTHER_EMAIL: "Email zajęty",
};

export const actions: Actions = {
  signInEmail: async (event) => {
    const formData = await event.request.formData();
    const email = parseEntry(formData.get("email"));
    const password = parseEntry(formData.get("password"));

    try {
      await auth.api.signInEmail({
        body: {
          email,
          password,
          callbackURL: "/auth/verification-success",
        },
      });
    } catch (error) {
      if (error instanceof APIError) {
        return fail(400, {
          message: errorAlert[error.body?.code ?? ""] || "Logowanie nieudane",
        });
      }
      return fail(500, { message: "Nieoczekiwany błąd" });
    }

    return redirect(302, "/projekt");
  },
  signUpEmail: async (event) => {
    const formData = await event.request.formData();
    const email = parseEntry(formData.get("email"));
    const password = parseEntry(formData.get("password"));
    const name = parseEntry(formData.get("name"));

    if (
      !name.trim().length ||
      !email.trim().length ||
      !password.trim().length
    ) {
      return fail(400, { message: "Uzupełnij wszystkie pola" });
    }

    try {
      await auth.api.signUpEmail({
        body: {
          email,
          password,
          name,
          callbackURL: "/auth/verification-success",
        },
      });
    } catch (error) {
      if (error instanceof APIError) {
        return fail(400, {
          message: errorAlert[error.body?.code ?? ""] || "Rejestracja nieudana",
        });
      }

      return fail(500, { message: "Nieoczekiwany błąd" });
    }

    return redirect(302, "/projekt");
  },
};
