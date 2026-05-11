import { drizzle } from "drizzle-orm/better-sqlite3";
import Database from "better-sqlite3";
import * as schema from "./schema";
import dotenv from "dotenv";

dotenv.config({ path: ".env.local" });

const sqlite = new Database(process.env.DB_FILE_NAME || "sqlite.db");
export const db = drizzle(sqlite, { schema });
