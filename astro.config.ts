import tailwindcss from "@tailwindcss/vite"
import { defineConfig, envField } from "astro/config"
import { loadEnv } from "vite-plus"

// @ts-expect-error
const env = loadEnv(process.env.NODE_ENV, process.cwd(), "")
export default defineConfig({
  site: env.SITE!,
  output: "static",
  // Match Cloudflare's slashless URLs for case studies and their canonical links.
  trailingSlash: "never",
  server: {
    port: 3000,
  },
  vite: {
    resolve: {
      tsconfigPaths: true,
    },
    plugins: [tailwindcss()],
  },
  devToolbar: {
    enabled: false,
  },
  env: {
    schema: {
      SITE: envField.string({
        context: "client",
        access: "public",
        url: true,
      }),
    },
  },
})
