import express from "express";
const app = express();
import filesRouter from "./routes/files.js";
import foldersRouter from "./routes/folders.js";

app.use(express.json());

app.use("/files", filesRouter);
app.use("/folders", foldersRouter);

export default app;
