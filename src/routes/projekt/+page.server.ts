import { projects } from "#lib/server/db/schema.ts";
import { db } from "#lib/server/db/index.ts";
import type { PageServerLoad } from "./$types";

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
  deleteProject: async () => {},
};
