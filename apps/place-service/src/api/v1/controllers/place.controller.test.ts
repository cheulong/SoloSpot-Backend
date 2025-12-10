import { describe, it, expect, vi } from "vitest";
import { createPlaceController } from "./place.controller";

const fakePlaceService = {
  getAllPlaces: vi.fn(),
  createPlace: vi.fn(),
  getPlaceById: vi.fn(),
  updatePlaceById: vi.fn(),
  deletePlaceById: vi.fn(),
  deleteAllPlaces: vi.fn(),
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
const req = {};
const res: any = { status: vi.fn().mockReturnThis(), json: vi.fn() };

describe("placeController", () => {
  const controller = createPlaceController(fakePlaceService as any);

  it("getPlaces()", async () => {
    fakePlaceService.getAllPlaces.mockResolvedValue(mockPlace);

    await controller.getPlaces(req, res);

    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.json).toHaveBeenCalledWith(mockPlace);
  });

  it("createPlace()", async () => {
    fakePlaceService.createPlace.mockResolvedValue({
      name: mockPlace[0]?.name,
    });

    await controller.createPlace(req, res);
    expect(res.status).toHaveBeenCalledWith(201);
    expect(res.json).toHaveBeenCalledWith({ name: mockPlace[0]?.name });
  });
});
