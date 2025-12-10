import { createInsertSchema, createSelectSchema, createUpdateSchema } from "drizzle-zod";
import { placeTable } from "./places";
import { z } from "zod";

export const insertPlaceSchema = createInsertSchema(placeTable, {
  name: (schema) => schema.min(2),
});


export type CreatePlaceInput = z.infer<typeof insertPlaceSchema>;