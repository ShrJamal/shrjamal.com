import { defineConfig } from "cf/config"

export default defineConfig({
  accountId: "67f6dc906faf3cdf2b26c2b30ab5fa25",
  worker: {
    name: "sajam",
    compatibilityDate: "2026-07-01",
    domains: ["sajam.dev", "cjamal.com", "shrjamal.com"],
    workersDev: true,
    previewUrls: false,
    observability: {
      enabled: true,
      logs: {
        enabled: true,
        invocationLogs: false,
      },
    },
    assets: {
      htmlHandling: "drop-trailing-slash",
      notFoundHandling: "404-page",
    },
  },
})
