import "dotenv/config";
import express from "express";
import { createPlacesRouter } from "./api/v1/routes/places";
import { errorHandler } from "./api/v1/middleware/error";
import { notFound } from "./api/v1/middleware/notFound";
import morgan from "morgan";
import cors from "cors";
import helmet from "helmet";
import { createPlaceService } from "./api/v1/services/place.service";
import { setCache } from "./api/v1/middleware/cache";

export default function (db: any) {
  const app = express();
  app.use(setCache);
  app.use(express.json());
  app.use(morgan("dev"));
  app.use(helmet());
  app.use(
    cors({
      origin: "*",
    })
  );

  app.get("/health", (req, res) => {
    res.status(200).send("Place server is healthy.");
  });

  const placeService = createPlaceService(db);

  app.use("/places/v1", createPlacesRouter({ placeService }));

  app.use(notFound);
  app.use(errorHandler);

  return app;
}
