import { projects } from "#lib/server/db/schema.ts";
import { db } from "#lib/server/db/index.ts";
import type { PageServerLoad } from "./$types";
import { eq } from "drizzle-orm";
import { redirect, fail } from "@sveltejs/kit";
import { auth } from "#lib/server/auth.ts";

export const load: PageServerLoad = async (event) => {
  if (!event.locals.user) {
    return redirect(302, "/login");
  }
  return {
    projects: await db.select().from(projects),
  };
};

export const actions = {
  create: async ({ request, locals }) => {
    if (!locals.user) {
      return redirect(303, "/login");
    }
    const data = await request.formData();
    const name = data.get("projectName");
    if (typeof name !== "string" || !name.trim().length) {
      return fail(400, { message: "Nazwa nie może być pusta" });
    }
    if (name.trim().length > 50) {
      return fail(400, { message: "Nazwa może mieć max 50 znaków" });
    }
    await db.insert(projects).values({ name: name.trim() });
  },
  delete: async ({ request, locals }) => {
    if (!locals.user) {
      return redirect(303, "/login");
    }
    const data = await request.formData();
    const id = data.get("projectId");
    if (typeof id !== "string" || !id.trim().length) {
      return fail(400, { message: "Ten obiekt nie istnieje" });
    }
    await db.delete(projects).where(eq(projects.id, id));
  },
  rename: async ({ request, locals }) => {
    if (!locals.user) {
      return redirect(303, "/login");
    }
    const data = await request.formData();
    const id = data.get("projectId");
    const name = data.get("projectName");
    if (typeof name !== "string" || !name.trim().length) {
      return fail(400, { message: "Nazwa nie może być pusta" });
    }
    if (name.trim().length > 50) {
      return fail(400, { message: "Nazwa może mieć max 50 znaków" });
    }
    if (typeof id !== "string" || !id.trim().length) {
      return fail(400, { message: "Ten obiekt nie istnieje" });
    }

    await db
      .update(projects)
      .set({ name: name.trim() })
      .where(eq(projects.id, id));
  },
  signOut: async (event) => {
    await auth.api.signOut({
      headers: event.request.headers,
    });
    return redirect(302, "/login");
  },
};
