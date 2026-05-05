import express, { Application } from "express";
import cors from "cors";
import morgan from "morgan";

import adminRoutes from "./routes/adminRoutes";
import authRoutes from "./routes/authRoutes";
import collectionRoutes from "./routes/collectionRoutes";
import productRoutes from "./routes/productRoutes";
import serviceRoutes from "./routes/serviceRoutes";
import errorHandler from "./middleware/errorHandler";
import notFound from "./middleware/notFound";

const app: Application = express();

app.use(
  cors({
    origin: process.env.FRONTEND_ORIGIN || "http://localhost:3000",
    credentials: true,
  }),
);
app.use(express.json({ limit: "1mb" }));
app.use(morgan("dev"));

app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", service: "boutique-backend" });
});

app.use("/api/auth", authRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/collections", collectionRoutes);
app.use("/api/products", productRoutes);
app.use("/api/services", serviceRoutes);

app.use(notFound);
app.use(errorHandler);

export default app;
