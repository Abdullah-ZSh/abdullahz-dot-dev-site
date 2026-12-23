// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import cloudflare from "@astrojs/cloudflare";

// https://astro.build/config
export default defineConfig({
  site: "https://abdullahz.dev",
  i18n: {
    locales: ["ar", "en"],
    defaultLocale: "ar",
  },
  redirects: {
    // Pages from the previous version of the site
    "/about": "/",
    "/blog": "/",
    "/gcrp": "/projects/",
  },
  integrations: [
    sitemap({
      i18n: { defaultLocale: "ar", locales: { ar: "ar", en: "en" } },
    }),
  ],
  adapter: cloudflare({
    platformProxy: {
      enabled: true,
    },
  }),
});
