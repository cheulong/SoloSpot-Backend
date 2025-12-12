import request from "supertest";
import { describe, it, expect, vi } from "vitest";
import makeApp from "../../../app";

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

const app = makeApp(fakeDb, 5000);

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
        fakeDb.insert.mockReset();
        fakeDb.insert.mockReturnValue({
          values: vi.fn().mockReturnValue({
            returning: vi.fn().mockResolvedValue([place]),
          }),
        });
        const res = (await request(app)
          .post("/places/v1")
          .send({ name: place.name })) as { body: PlaceResponse };
        expect(res.body.id).toBeDefined();
      }
    );

    // should return 201 and the created place
    it("should return 201 code", async () => {
      fakeDb.insert.mockReset();
      fakeDb.insert.mockReturnValue({
        values: vi.fn().mockReturnValue({
          returning: vi.fn().mockResolvedValue([mockPlace[0]]),
        }),
      });
      const res = await request(app)
        .post("/places/v1")
        .send({ name: "Test Place" });
      expect(res.body.id).toBeDefined();
      expect(res.body).toMatchObject({
        id: expect.any(Number),
        name: "Test Place",
      });
      expect(res.status).toBe(201);
    });

    // should respond with a json format with the place id
    // should specify json in the content-type header
    it("should specify json in the content-type header", async () => {
      const res = await request(app)
        .post("/places/v1")
        .send({ name: "Test Place" });
      expect(res.headers["content-type"]).toMatch(/json/);
    });
  });

  describe("given an invalid place name", () => {
    // should return 400
    it.each([{}, { name: "A" }, { name: null }])(
      "should return 400 code for %o",
      async (body) => {
        const res = await request(app).post("/places/v1").send(body);
        expect(res.status).toBe(400);
      }
    );
  });
});
