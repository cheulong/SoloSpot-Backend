import { createInsertSchema } from "drizzle-zod";
import { placeTable } from "./places";

export const insertPlaceSchema = createInsertSchema(placeTable, {
  name: (schema) => schema.min(2),
});
