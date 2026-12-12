import express from "express";
import cors from "cors";
import db from "./Kabizine/Database";
import UserRoutes from "./Kabizine/Users/routes";
import IssueRoutes from "./Kabizine/Issues/routes";
import FundraiserRoutes from "./Kabizine/Fundraisers/routes";
import ProductRoutes from "./Kabizine/Products/routes";
const app = express();
app.use(
  cors({
    origin: (process.env.CLIENT_URL || "http://localhost:3000")
      .split(",")
      .map((o) => o.trim().replace(/\/$/, "")),
    credentials: true,
  }),
);
app.use(express.json({ limit: "5mb" }));
UserRoutes(app, db);
IssueRoutes(app, db);
FundraiserRoutes(app, db);
ProductRoutes(app, db);
app.listen(process.env.PORT || 4000);
