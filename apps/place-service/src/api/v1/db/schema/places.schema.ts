import {
  pgTable,
  timestamp,
  uuid,
  varchar,
} from "drizzle-orm/pg-core";
import z, { object, string } from "zod";

/**
 * @openapi
 * components:
 *   schemas:
 *     Place:
 *       type: object
 *       properties:
 *         id:
 *           type: string
 *         name:
 *           type: string
 *         createdAt:
 *           type: string
 *     PlaceList:
 *       type: array
 *       items:
 *         $ref: "#/components/schemas/Place"
 */
export const placeTable = pgTable("places", {
  id: uuid("id").primaryKey().defaultRandom(),
  name: varchar("name", { length: 255 }).notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

/**
 * @openapi
 * components:
 *   schemas:
 *     CreatePlaceInput:
 *       type: object
 *       required:
 *         - name
 *       properties:
 *         name:
 *           type: string
 *           description: The name of the place
 *           default: "Central Park"
 *     CreatePlaceResponse:
 *       type: object
 *       properties:
 *         name:
 *           type: string
 *         id:
 *           type: string
 *         createdAt:
 *           type: string
 */
export const createPlaceSchema = object({
  body: object({
    name: string({
      error: "Place Name is required",
    }).min(2, "Place name must be at least 2 characters long"),
  }),
});

export type CreatePlaceInput = z.infer<typeof createPlaceSchema>;