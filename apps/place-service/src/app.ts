import "dotenv/config";
import express from "express";
import { createPlacesRouter } from "./api/v1/routes/places.route";
import { errorHandler } from "./api/v1/middleware/error.middleware";
import { notFound } from "./api/v1/middleware/notFound.middleware";
import morgan from "morgan";
import cors from "cors";
import helmet from "helmet";
import { createPlaceService } from "./api/v1/services/place.service";
import { setCache } from "./api/v1/middleware/cache.middleware";
import swaggerDocs from "./util/swagger";



export default function (db: any, port: number) {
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

/**
 * @openapi
 * /health:
 *   get:
 *     tags:
 *       - Health
 *     summary: Check if the server is healthy
 *     responses:
 *       200:
 *         description: Server is healthy
 */
  app.get("/health", (req, res) => {
    res.status(200).send("Place server is healthy.");
  });

  const placeService = createPlaceService(db);

  app.use("/places/v1", createPlacesRouter({ placeService }));

  swaggerDocs(app, port);
  app.use(notFound);
  app.use(errorHandler);
  return app;
}
