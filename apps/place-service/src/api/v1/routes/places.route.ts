import express from "express";
import { asyncHandler } from "../middleware/asyncHandler.middleware";
import { createPlaceController } from "../controllers/place.controller";
import { validate } from "../middleware/validate.middleware";
import { createPlaceSchema } from "../db/schema/places.schema";

export const createPlacesRouter = ({ placeService }: { placeService: any }) => {
  const router = express.Router();
  const controller = createPlaceController(placeService);
  /**
   * @openapi
   * /places/v1/:
   *  get:
   *    tags:
   *      - Place
   *    summary: Get all places
   *    responses:
   *      200:
   *        description: Successful response
   *        content:
   *          application/json:
   *            schema:
   *             $ref: "#/components/schemas/PlaceList"
   *  post:
   *    tags:
   *      - Place
   *    summary: Create a new place
   *    requestBody:
   *      required: true 
   *      content:
   *        application/json:
   *          schema:
   *            $ref: "#/components/schemas/CreatePlaceInput"
   *    responses:
   *       201:
   *         description: Place created successfully
   *         content:
   *           application/json:
   *             schema:
   *               $ref: "#/components/schemas/CreatePlaceResponse"
   *       400:
   *         description: Bad request
   *  delete:
   *    tags:
   *      - Place
   *    summary: Delete all places
   *    responses:
   *      200:
   *        description: All places deleted successfully
   *      400:
   *        description: Bad request
   *      404:
   *        description: Place not found
   */
  router
    .route("/")
    .get(asyncHandler(controller.getPlaces))
    .post(validate(createPlaceSchema), asyncHandler(controller.createPlace))
    .delete(asyncHandler(controller.deleteAllPlaces));

  /**
   * @openapi
   * /places/v1/{id}:
   *  get:
   *    tags:
   *      - Place
   *    summary: Get a place by ID
   *    parameters:
   *      - in: path
   *        name: id
   *        required: true
   *        schema:
   *          type: string
   *          format: uuid
   *    responses:
   *      200:
   *        description: Successful response
   *        content:
   *          application/json:
   *            schema:
   *             $ref: "#/components/schemas/Place"
   *  put:
   *    tags:
   *      - Place
   *    summary: Update a place by ID
   *    parameters:
   *      - in: path
   *        name: id
   *        required: true
   *        schema:
   *          type: string
   *          format: uuid
   *    requestBody:
   *      required: true
   *      content:
   *        application/json:
   *          schema:
   *            type: object
   *            properties:
   *              name:
   *                type: string
   *    responses:
   *      200:
   *        description: Place updated successfully
   *        content:
   *          application/json:
   *            schema:
   *              $ref: "#/components/schemas/Place"
   *      404:
   *        description: Place not found
   *  delete:
   *    tags:
   *      - Place
   *    summary: Delete a place by ID
   *    parameters:
   *      - in: path
   *        name: id
   *        required: true
   *        schema:
   *          type: string
   *          format: uuid
   *    responses:
   *      200:
   *        description: Place deleted successfully
   *        404:
   *          description: Place not found
   */
  router
    .route("/:id")
    .get(asyncHandler(controller.getPlaceById))
    .put(asyncHandler(controller.updatePlace))
    .delete(controller.deletePlace);

  return router;
};
