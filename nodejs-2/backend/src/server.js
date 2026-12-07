import authRoutes from "./routes/auth.routes.js";
import cookieParser from "cookie-parser";
import express from "express";
import cors from "cors";

const app = express();

app.use(express.json());
app.use(cookieParser());
app.use(cors({
    origin: process.env.FRONTEND_URL,
    credentials: true
}));

app.use("/auth", authRoutes);

app.listen(process.env.PORT, () => {
    console.log(`Running the API on port ${process.env.PORT}..`);
});