import app from "./app.js";
import dotenv from "dotenv";
import dbConfig from "./database/db.js";

dotenv.config();

dbConfig()
  .then(() => {
    app.listen(process.env.PORT, () => {
      console.log(`Server is running at port ${process.env.PORT}`);
    });
    app.on("error", () => {
      console.log("app id failed!!!!!!!!", error);
    });
  })
  .catch((error) => {
    console.error("DB connection Failed!! : ", error);
  });
