import { neon } from "@neondatabase/serverless";

let database: ReturnType<typeof neon> | undefined;

export function getDatabase() {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) throw new Error("DATABASE_URL no está configurada para EducaciónVNE.");
  database ??= neon(connectionString);
  return database;
}