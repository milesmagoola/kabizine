import express from "express";
import cors from "cors";
import db from "./Kambaz/Database";
import UserRoutes from "./Kambaz/Users/routes";
const app = express();
app.use(cors());
app.use(express.json());
UserRoutes(app, db);
app.listen(process.env.PORT || 4000);
