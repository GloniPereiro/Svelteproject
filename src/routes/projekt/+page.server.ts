import { projects } from "#lib/server/db/schema.ts";
import { db } from "#lib/server/db/index.ts";
import type { PageServerLoad } from "./$types";

export const load: PageServerLoad = async () => {
  return {
    projects: await db.select().from(projects),
  };
};
