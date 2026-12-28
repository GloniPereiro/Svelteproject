import { projects } from "#lib/server/db/schema.ts";
import { db } from "#lib/server/db/index.ts";
import type { PageServerLoad } from "./$types";
import { eq } from "drizzle-orm";

export const load: PageServerLoad = async () => {
  return {
    projects: await db.select().from(projects),
  };
};

export const actions = {
  create: async ({ request }) => {
    const data = await request.formData();
    const name = data.get("projectName");
    if (typeof name === "string" && name.trim().length) {
      await db.insert(projects).values({ name: name.trim() });
    }
  },
  delete: async ({ request }) => {
    const data = await request.formData();
    const id = data.get("projectId");
    if (typeof id === "string" && id.trim().length) {
      await db.delete(projects).where(eq(projects.id, id));
    }
  },
  rename: async ({ request }) => {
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
};
