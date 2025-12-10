import { describe, it, expect, vi } from "vitest";
import { createPlaceService } from "./place.service";
import type { PlaceService } from "./place.type";

describe("placeService", () => {
  const fakeDb = {
    select: vi.fn().mockReturnThis(),
    from: vi.fn(),
    where: vi.fn(),
    insert: vi.fn().mockReturnThis(),
    values: vi.fn().mockReturnThis(),
    returning: vi.fn(),
    update: vi.fn().mockReturnThis(),
    set: vi.fn().mockReturnThis(),
    delete: vi.fn().mockReturnThis(),
  };
  const service = createPlaceService(fakeDb as any) as PlaceService;

  it("getAllPlaces()", async () => {
    fakeDb.from.mockResolvedValue([{ id: 1 }]);

    const result = await service.getAllPlaces();

    expect(result).toEqual([{ id: 1 }]);
  });

  it("createPlace()", async () => {
    fakeDb.returning.mockResolvedValue([{ id: 1, name: "Park" }]);

    const result = await service.createPlace({ name: "Park" });

    expect(result.name).toBe("Park");
  });
});
