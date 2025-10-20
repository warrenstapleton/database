import { drizzle } from "drizzle-orm/postgres-js";
export { sql, eq, and, or } from "drizzle-orm";
import * as schema from "../database/schema";
export const tables = schema;
import { getValidatedEnv } from '#imports';

const env = getValidatedEnv();

console.log('Using DATABASE_URL:', env.DATABASE_URL);
export function useDrizzle() {
  return drizzle(env.DATABASE_URL!, {
    schema,
  });
}
