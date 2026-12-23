"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const seed_1 = require("./bootstrap/seed");
exports.default = {
    /**
     * An asynchronous register function that runs before
     * your application is initialized.
     */
    register( /* { strapi }: { strapi: Core.Strapi } */) { },
    /**
     * An asynchronous bootstrap function that runs before
     * your application gets started.
     */
    async bootstrap({ strapi }) {
        if (process.env.SKIP_SEED === "true") {
            strapi.log.info("[seed] Skipping automatic seed (SKIP_SEED=true)");
            return;
        }
        try {
            await (0, seed_1.seedMirosContent)(strapi);
        }
        catch (error) {
            strapi.log.error("[seed] Failed to seed MIROS content:", error);
        }
    },
};
