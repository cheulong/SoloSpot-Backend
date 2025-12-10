import { eq } from "drizzle-orm";
import { db } from "../db/index";
import { placeTable } from "../db/schema/places";
import { validate as isUuid } from "uuid";
import { insertPlaceSchema } from "../db/schema/places.zod";

// @desc Get all places
// @route GET /places
export const getPlaces = async (req: any, res: any) => {
  const places = await db.select().from(placeTable);
  res.status(200).json(places);
};

// @desc Create a place
// @route POST /places
export const createPlace = async (req: any, res: any) => {
  const placeData = insertPlaceSchema.parse(req.body);
  const newPlace = await db.insert(placeTable).values(placeData).returning();
  res.status(201).json(newPlace[0]);
};

// @desc Get a place by ID
// @route GET /places/:id
export const getPlaceById = async (req: any, res: any) => {
  const { id } = req.params;

  if (!isUuid(id)) {
    return res.status(400).json({ message: "Invalid place id" });
  }

  const place = await db
    .select()
    .from(placeTable)
    .where(eq(placeTable.id, req.params.id));

  if (!place[0]) {
    return res.status(404).json({ message: "Place not found" });
  }
  res.status(200).json(place[0]);
};

// @desc Update a place
// @route PUT /places/:id
export const updatePlace = async (req: any, res: any) => {
  const newPlaceData = req.body;
  const place = await db
    .update(placeTable)
    .set(newPlaceData)
    .where(eq(placeTable.id, req.params.id))
    .returning();
  res.status(200).json(place[0]);
};

// @desc Delete a place
// @route DELETE /places/:id
export const deletePlace = async (req: any, res: any) => {
  const deletePlaceResult = await db
    .delete(placeTable)
    .where(eq(placeTable.id, req.params.id))
    .returning();
  res
    .status(200)
    .json({
      message: "Place deleted successfully",
      place: deletePlaceResult[0],
    });
};

// @desc Get all places
// @route GET /places
export const getAllPlaces = async (req: any, res: any) => {
  await db.select().from(placeTable);
  res.status(200).json({ message: "All places deleted successfully" });
};
