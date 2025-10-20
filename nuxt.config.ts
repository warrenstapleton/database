// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  devtools: { enabled: true },
  nitro: {
    experimental: {
      tasks: true,
    },
  },
  runtimeConfig: {
    // Private keys are only available on the server
    DATABASE_URL: process.env.DATABASE_URL,
  }, 
});
