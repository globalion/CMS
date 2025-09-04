import express from "express";
import {
  Connection,
  UploadArchaeologyrsdata,
  uploadLeadershipdata,
  UploadMuseumsdata,
} from "../../../services/admin/upload/index.js";
import { Verifytoken } from "../../../midddleware/jwt_token/verify.js";

const uploadroutes = express.Router();

// POST routes for uploading data
uploadroutes.post("/museums-data", UploadMuseumsdata);
uploadroutes.post("/archaeology-data", Verifytoken, UploadArchaeologyrsdata);
uploadroutes.post("/leadership-data", Verifytoken, uploadLeadershipdata);

// GET route to check server connection
uploadroutes.get("/cheackconnection", Connection);

// Export the router to use in your main app
export default uploadroutes;
