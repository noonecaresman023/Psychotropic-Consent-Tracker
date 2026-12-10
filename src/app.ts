import express from "express";
import path from "node:path";
import pageRoutes from "./routes/pages.js";

const app = express();

// Configure Pug
app.set("view engine", "pug");
app.set("views", path.resolve("views"));

// Serve CSS, images, and JavaScript
app.use(express.static(path.resolve("public")));

// Parse incoming requests
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Register page routes
app.use("/", pageRoutes);

export default app;