import dotenv from "dotenv";
import { defineConfig } from "prisma/config";

dotenv.config({ quiet: true });

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: { path: "prisma/migrations" },
  datasource: {
    // Used by the Prisma CLI only. "prisma generate" also works without it.
    url: process.env.DIRECT_URL ?? "",
  },
});
