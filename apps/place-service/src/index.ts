import "dotenv/config";
import express from "express";
import placeApiV1 from "./api/v1/routes/places";
import { logger } from "./api/v1/middleware/logger";
import { errorHandler } from "./api/v1/middleware/error";
import { notFound } from "./api/v1/middleware/notFound";
import morgan from "morgan";
import cors from "cors";
import helmet from "helmet";

const app = express();
app.use(express.json());

app.use(morgan('dev'))
app.use(helmet());
app.use(cors({
  origin: '*'
}));

const PORT = process.env.PORT || 5000;

app.get("/health", (req, res) => {
  res.status(200).send("Place server is healthy.");
});

app.use("/places/v1", placeApiV1);

app.use(notFound);
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Server is running on ${PORT}`);
});
