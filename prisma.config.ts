import "dotenv/config";
import { defineConfig } from "prisma/config";

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
  },
  datasource: {
    // Supports Vercel Postgres (POSTGRES_URL_NON_POOLING), Supabase (DIRECT_URL), and fallback (DATABASE_URL)
    url:
      process.env["POSTGRES_URL_NON_POOLING"] ??
      process.env["DIRECT_URL"] ??
      process.env["DATABASE_URL"]!,
  },
});
