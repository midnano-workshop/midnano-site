import { defineConfig } from "astro/config";

const site = process.env.SITE_URL ?? "http://localhost:4321";
const base = process.env.SITE_BASE ?? "/";

export default defineConfig({
  site,
  base,
  devToolbar: {
    enabled: false
  }
});
