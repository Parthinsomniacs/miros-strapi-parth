import type { Core } from "@strapi/strapi";
import { seedMirosContent } from "./bootstrap/seed";

export default {
  /**
   * An asynchronous register function that runs before
   * your application is initialized.
   */
  register(/* { strapi }: { strapi: Core.Strapi } */) {},

  /**
   * An asynchronous bootstrap function that runs before
   * your application gets started.
   */
  async bootstrap({ strapi }: { strapi: Core.Strapi }) {
    if (process.env.SKIP_SEED === "true") {
      strapi.log.info("[seed] Skipping automatic seed (SKIP_SEED=true)");
      return;
    }
    try {
      await seedMirosContent(strapi);
    } catch (error) {
      strapi.log.error("[seed] Failed to seed MIROS content:", error);
    }
  },
};
