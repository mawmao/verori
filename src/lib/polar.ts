
import { createPolar } from "@polar-sh/sdk/2026-10"

export const polar = createPolar({
  accessToken: process.env.POLAR_ACCESS_TOKEN!,
  environment: process.env.NODE_ENV === "development" ? "sandbox" : "production"
})
