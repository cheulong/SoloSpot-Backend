import { validate as isUuid } from "uuid";
import type { PlaceService } from "../services/place.type";

export const createPlaceController = (placeService: PlaceService) => ({
  // @desc Get all places
  // @route GET /places
  getPlaces: async (req: any, res: any) => {
    const places = await placeService.getAllPlaces();
    res.status(200).json(places);
  },

  // @desc Create a place
  // @route POST /places
  createPlace: async (req: any, res: any) => {
    const placeData = req.body;
    const newPlace = await placeService.createPlace(placeData);
    res.status(201).json(newPlace);
  },

  // @desc Get a place by ID
  // @route GET /places/:id
  getPlaceById: async (req: any, res: any) => {
    const { id } = req.params;

    if (!isUuid(id)) {
      return res.status(400).json({ message: "Invalid place id" });
    }

    const place = await placeService.getPlaceById(id);

    if (!place) {
      return res.status(404).json({ message: "Place not found" });
    }
    res.status(200).json(place);
  },

  // @desc Update a place
  // @route PUT /places/:id
  updatePlace: async (req: any, res: any) => {
    const { id } = req.params;

    if (!isUuid(id)) {
      return res.status(400).json({ message: "Invalid place id" });
    }
    const newPlaceData = req.body;
    const place = await placeService.updatePlaceById(
      req.params.id,
      newPlaceData
    );
    if (!place) {
      return res.status(404).json({ message: "Place not found" });
    }
    res.status(200).json(place);
  },

  // @desc Delete a place
  // @route DELETE /places/:id
  deletePlace: async (req: any, res: any) => {
    const { id } = req.params;

    if (!isUuid(id)) {
      return res.status(400).json({ message: "Invalid place id" });
    }
    const deletePlaceResult = await placeService.deletePlaceById(req.params.id);
    if (!deletePlaceResult) {
      return res.status(404).json({ message: "Place not found" });
    }
    res.status(200).json({
      message: "Place deleted successfully",
      place: deletePlaceResult,
    });
  },

  // @desc Delete all places
  // @route DELETE /places
  deleteAllPlaces: async (req: any, res: any) => {
    await placeService.deleteAllPlaces();
    res.status(200).json({ message: "All places deleted successfully" });
  },
});
