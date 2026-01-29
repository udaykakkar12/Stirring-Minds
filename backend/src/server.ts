import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import connectDB from "./config/db";

import authRoutes from "./routes/auth.routes";
import dealRoutes from "./routes/deal.routes";
import claimRoutes from "./routes/claim.routes";
import adminRoutes from "./routes/admin.routes";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

// routes
app.use("/api/auth", authRoutes);
app.use("/api/deals", dealRoutes);
app.use("/api/claims", claimRoutes);
app.use("/api/admin", adminRoutes);

connectDB().then(() => {
  app.listen(5000, () => {
    console.log("Server running on port 5000");
  });
});
