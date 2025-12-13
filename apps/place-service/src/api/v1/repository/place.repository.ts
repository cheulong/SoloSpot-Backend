import { eq } from "drizzle-orm";
import { placeTable } from "../db/schema/places.schema";
import type { PlaceRepository } from "./place.repository.type";

export const createPlaceRepository = (db: any): PlaceRepository => ({
  getAll: async () => {
    return db.select().from(placeTable);
  },
  create: async (placeData: any) => {
    const [place] = await db.insert(placeTable).values(placeData).returning();
    return place;
  },
  getById: async (id: string) => {
    const [place] = await db
      .select()
      .from(placeTable)
      .where(eq(placeTable.id, id));

    return place;
  },
  updateById: async (id: string, placeData: any) => {
    const [place] = await db
      .update(placeTable)
      .set(placeData)
      .where(eq(placeTable.id, id))
      .returning();

    return place;
  },
  deleteById: async (id: string) => {
    const [place] = await db
      .delete(placeTable)
      .where(eq(placeTable.id, id))
      .returning();

    return place;
  },
  deleteAll: async () => {
    const deletedPlaces = await db
      .delete(placeTable)
      .returning({ deleted: placeTable.id });
    return deletedPlaces;
  },
});
