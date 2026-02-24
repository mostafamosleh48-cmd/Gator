import { defineConfig } from "drizzle-kit";
import fs from "fs";
import os from "os";
import path from "path";

const configPath = path.join(os.homedir(), ".gatorconfig.json");
const rawConfig = JSON.parse(fs.readFileSync(configPath, "utf-8"));

export default defineConfig({
  schema: "./src/lib/db/schema.ts",
  out: "./src/lib/db/migrations",
  dialect: "postgresql",
  dbCredentials: {
    url: rawConfig.db_url,
  },
});
