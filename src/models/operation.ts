import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The write operation to perform. insert creates a new record, insertOrUpdate creates or updates,
 * update modifies existing, delete removes.
 */
export const Operation = {
  Insert: "insert",
  InsertOrUpdate: "insertOrUpdate",
  Update: "update",
  Delete: "delete",
} as const;
export type Operation = (typeof Operation)[keyof typeof Operation] | (string & {});

export const operationSchema: EnumSchema<Operation> = s.enumOf<Operation>(Operation);
