import { projects } from "#lib/server/db/schema.ts";
import { db } from "#lib/server/db/index.ts";
import type { PageServerLoad } from "./$types";
import { eq } from "drizzle-orm";
import { redirect } from "@sveltejs/kit";
import { auth } from "#lib/server/auth.ts";

export const load: PageServerLoad = async (event) => {
  if (!event.locals.user) {
    return redirect(302, "/demo/better-auth/login");
  }
  return {
    projects: await db.select().from(projects),
  };
};

export const actions = {
  create: async ({ request, locals }) => {
    if (!locals.user) {
      return redirect(303, "/demo/better-auth/login");
    }
    const data = await request.formData();
    const name = data.get("projectName");
    if (typeof name === "string" && name.trim().length) {
      await db.insert(projects).values({ name: name.trim() });
    }
  },
  delete: async ({ request, locals }) => {
    if (!locals.user) {
      return redirect(303, "/demo/better-auth/login");
    }
    const data = await request.formData();
    const id = data.get("projectId");
    if (typeof id === "string" && id.trim().length) {
      await db.delete(projects).where(eq(projects.id, id));
    }
  },
  rename: async ({ request, locals }) => {
    if (!locals.user) {
      return redirect(303, "/demo/better-auth/login");
    }
    const data = await request.formData();
    const id = data.get("projectId");
    const name = data.get("projectName");
    if (
      typeof id === "string" &&
      id.trim().length &&
      typeof name === "string" &&
      name.trim().length
    ) {
      await db
        .update(projects)
        .set({ name: name.trim() })
        .where(eq(projects.id, id));
    }
  },
  signOut: async (event) => {
    await auth.api.signOut({
      headers: event.request.headers,
    });
    return redirect(302, "/demo/better-auth/login");
  },
};
