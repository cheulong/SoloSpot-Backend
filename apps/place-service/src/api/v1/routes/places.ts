import express from "express";
import { asyncHandler } from "../middleware/asyncHandler";
import { createPlace, deletePlace, getPlaceById, getPlaces, updatePlace } from "../controllers/placeController";

const router = express.Router();

router
  .route("/")
  .get(asyncHandler(getPlaces))
  .post(asyncHandler(createPlace));

router
  .route("/:id")
  .get(asyncHandler(getPlaceById))
  .put(asyncHandler(updatePlace))
  .delete(asyncHandler(deletePlace));

export default router;
