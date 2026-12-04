import express, {Request, Response} from 'express';
import dotenv from "dotenv";
import cors from "cors";
import cookieParser from "cookie-parser";
import {errorMiddleware} from "./middleware/error.middleware";
import {z} from "zod";
import {validateMiddleware} from "./middleware/validate.middleware";
import {authExample} from "./modules/auth/auth.controller";

dotenv.config()

const CLIENT_URL = process.env.CLIENT_URL || "http://localhost:3000"

export const app = express()

app.use(
    cors({
        origin: CLIENT_URL,
        credentials: true,
        methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
        allowedHeaders: ["Content-Type", "Authorization"],
    })
);

app.use(express.json())
app.use(cookieParser())

app.use((req:Request, res: Response) => {
    res.status(404).json({
        error: "Not Found"
    })
})

app.use(errorMiddleware)