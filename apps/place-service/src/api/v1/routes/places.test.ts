import request from "supertest";
import { describe, it, expect, vi, beforeEach } from "vitest";
import express from "express";
import { createPlacesRouter } from "./places";
import { errorHandler } from "../middleware/error";

const fakePlaceService = {
  getAllPlaces: vi.fn(),
  createPlace: vi.fn(),
  getPlaceById: vi.fn(),
  updatePlaceById: vi.fn(),
  deletePlaceById: vi.fn(),
  deleteAllPlaces: vi.fn(),
};

const makeApp = () => {
  const app = express();
  app.use(express.json());
  app.use("/places/v1", createPlacesRouter({ placeService: fakePlaceService }));
  app.use(errorHandler);
  return app;
};

interface PlaceResponse {
  id: string | number;
  name: string;
  // Add other properties that the response might have
}

const mockPlace: PlaceResponse[] = [
  { id: 0, name: "Test Place" },
  { id: 1, name: "Test Place1" },
  { id: 2, name: "Test Place2" },
];

describe("POST /place/v1", () => {
  describe("given a valid place name", () => {
    // should save the place in the database
    it.each(mockPlace)(
      "should save the place in the database for %s",
      async (place) => {
        fakePlaceService.createPlace.mockReset();
        fakePlaceService.createPlace.mockResolvedValue(place);
        const res = (await request(makeApp())
          .post("/places/v1")
          .send({ name: place.name })) as { body: PlaceResponse };
        expect(fakePlaceService.createPlace.mock.calls.length).toBe(1);
        const firstCall = fakePlaceService.createPlace.mock.calls.at(0);

        expect(firstCall).toBeDefined();
        expect(firstCall![0]).toEqual({ name: place.name });
        expect(res.body.id).toBeDefined();
      }
    );

    // should return 201 and the created place
    it("should return 201 code", async () => {
      const res = await request(makeApp())
        .post("/places/v1")
        .send({ name: "Test Place" });
      expect(res.status).toBe(201);
    });

    // should respond with a json format with the place id
    // should specify json in the content-type header
    it("should specify json in the content-type header", async () => {
      const res = await request(makeApp())
        .post("/places/v1")
        .send({ name: "Test Place" });
      expect(res.headers["content-type"]).toMatch(/json/);
    });
  });

  describe("given an invalid place name", () => {
    // should return 400
    it.each([{}, { name: "A"} , { name: null }])(
      "should return 400 code for %o",
      async (body) => {
        fakePlaceService.createPlace.mockReset();
        const res = await request(makeApp()).post("/places/v1").send(body);
        expect(res.status).toBe(400);
        expect(fakePlaceService.createPlace.mock.calls.length).toBe(0);
      }
    );
  });
});
