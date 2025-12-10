import "dotenv/config";
import makeApp from "./app";
import { db } from "./api/v1/db";
const PORT = process.env.PORT || 5000;
const app = makeApp(db);

app.listen(PORT, () => {
  console.log(`Server is running on ${PORT}`);
});
