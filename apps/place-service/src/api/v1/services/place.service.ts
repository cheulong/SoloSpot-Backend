import { eq } from "drizzle-orm";
import { placeTable } from "../db/schema/places";
import type { PlaceService } from "./place.type";

export const createPlaceService = (db: any): PlaceService => ({
  getAllPlaces: async () => {
    return db.select().from(placeTable);
  },
  createPlace: async (placeData: any) => {
    const [place] = await db.insert(placeTable).values(placeData).returning();
    return place;
  },
  getPlaceById: async (id: string) => {
    const [place] = await db
      .select()
      .from(placeTable)
      .where(eq(placeTable.id, id));
    if (!place) {
      throw new Error("Place not found");
    }
    return place;
  },
  updatePlaceById: async (id: string, placeData: any) => {
    const [place] = await db
      .update(placeTable)
      .set(placeData)
      .where(eq(placeTable.id, id))
      .returning();
    if (!place) {
      throw new Error("Place not found");
    }
    return place;
  },
  deletePlaceById: async (id: string) => {
    const [place] = await db
      .delete(placeTable)
      .where(eq(placeTable.id, id))
      .returning();
    if (!place) {
      throw new Error("Place not found");
    }
    return place;
  },
  deleteAllPlaces: async () => {
    const deletedPlaces = await db.delete(placeTable).returning({ deleted: placeTable.id });
    return deletedPlaces;
  },
});
