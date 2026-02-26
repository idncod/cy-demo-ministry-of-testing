import { defineConfig } from "cypress"

export default defineConfig({
  e2e: {
    baseUrl: "http://localhost:3000",
    allowCypressEnv: true,
    env: {
      AUTH_DEMO_EMAIL: "demo@5adayclub.uk",
      AUTH_UNKNOWN_EMAIL: "unknown.user@5adayclub.uk",
      AUTH_WRONG_PASSWORD: "wrong-password"
    }
  }
})