import app from "./app.js";
import { Databaseconnnection } from "./database/index.js";
Databaseconnnection();

process.on("uncaughtException", (err) => {
  console.error(`Uncaught Exception: ${err.message}`);
  console.error(err.stack);
  console.log("Shutting down the server for handling uncaught exceptions");
  process.exit(1);
});

// Create server
const server = app.listen(process.env.PORT, () => {
  console.log(`Server is running on http://localhost:${process.env.PORT}`);
});

// Global error handler for Express
app.use((err, req, res, next) => {
  console.error("Express Error:", err);
  res.status(err.statusCode || 500).json({
    success: false,
    message: err.message || "Internal Server Error",
  });
});

// Unhandle promise rejection
process.on("unhandledRejection", (err) => {
  console.error(`Unhandled Rejection: ${err.message}`);
  console.error(err.stack);
  console.log("Shutting down server for unhandled promise rejection");
  server.close(() => {
    process.exit(1);
  });
});
