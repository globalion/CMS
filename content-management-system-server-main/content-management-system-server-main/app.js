import express from "express";
import bodyparser from "body-parser";
import core from "cors";
import cookieParser from "cookie-parser";
import * as dotenv from "dotenv";
import updateroutes from "./routes/admin/update/index.js";
import uploadroutes from "./routes/admin/upload/index.js";
import userRoutes from "./routes/user/index.js";
import authRoutes from "./routes/auth/index.js";

dotenv.config();
const app = express();
app.use(bodyparser.json());
app.use(cookieParser());
app.use("/uploadimages", express.static("uploadimages"));
app.use(
  core({
    origin: ["http://localhost:3000", "http://localhost:5173"],
    credentials: true,
  })
);

app.use("/admin/upload", uploadroutes);
app.use("/admin/update", updateroutes);
app.use("/user", userRoutes);
app.use("/auth", authRoutes);

export default app;
