
import mongoose from "mongoose";
import * as dotenv from "dotenv";
dotenv.config();
const databaseurl = process.env.DATABASE_URL;

export const Databaseconnnection = () => {
  return mongoose
    .connect(databaseurl)
    .then(() => {
      console.log("✅ Database connected");
    })
    .catch((error) => {
      console.error("❌ Database connection failed:", error.message);
    });
};
