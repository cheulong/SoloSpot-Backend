import express from "express";
import { asyncHandler } from "../middleware/asyncHandler";
import { createPlaceController } from "../controllers/place.controller";
import { validate } from "../middleware/validate";
import {
  insertPlaceSchema,
} from "../db/schema/places.zod";

export const createPlacesRouter = ({ placeService }: { placeService: any }) => {
  const router = express.Router();
  const controller = createPlaceController(placeService);

  router
    .route("/")
    .get(asyncHandler(controller.getPlaces))
    .post(validate(insertPlaceSchema), asyncHandler(controller.createPlace));

  router
    .route("/:id")
    .get(asyncHandler(controller.getPlaceById))
    .put(asyncHandler(controller.updatePlace))
    .delete(controller.deletePlace);

  return router;
};
