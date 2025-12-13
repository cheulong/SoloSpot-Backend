import type { PlaceService } from "./place.type";
import { createPlaceRepository } from "../repository/place.repository";

export const createPlaceService = (db: any): PlaceService => {
  const placeRepo = createPlaceRepository(db);
  return {
  getAllPlaces: async () => {
    return placeRepo.getAll();
  },
  createPlace: async (placeData: any) => {
    return placeRepo.create(placeData);
  },
  getPlaceById: async (id: string) => {
    const place = await placeRepo.getById(id);
    if (!place) {
      throw new Error(`Place with id ${id} not found`);
    }
    return place;
  },
  updatePlaceById: async (id: string, placeData: any) => {
    await placeRepo.getById(id);
    return placeRepo.updateById(id, placeData);
  },
  deletePlaceById: async (id: string) => {
    await placeRepo.getById(id);
    return placeRepo.deleteById(id);
  },
  deleteAllPlaces: async () => {
    return placeRepo.deleteAll();
  },
}};
