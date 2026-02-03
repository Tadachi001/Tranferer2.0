import { defineConfig } from "@prisma/config";

export default defineConfig({
  datasource: {
    db: {
      provider: "postgresql",
      adapter: {
        url: process.env.DATABASE_URL, // ta variable d'environnement
      },
    },
  },
});