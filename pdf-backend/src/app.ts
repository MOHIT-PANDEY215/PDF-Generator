import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import routesInit from "./routes.js";

const app = express();

app.use(cors({ credentials: true }));
app.use(express.json());
app.use(cookieParser());

routesInit(app);

export default app;