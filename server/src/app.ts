import express, {Request, Response} from 'express';
import cors from "cors";
import cookieParser from "cookie-parser";
import {errorMiddleware} from "./middleware/error.middleware";
import {authRoute} from "./modules/auth/auth.route";
import {filmRoute} from "./modules/film/film.route";
import {userRoute} from "./modules/user/user.route";

const CLIENT_URL = process.env.CLIENT_URL || "http://localhost:3000"
const API_VERSION = "/api/v1"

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

app.use(
    `${API_VERSION}/auth`,
    authRoute
)

app.use(
    `${API_VERSION}/user`,
    userRoute
)

app.use(
    API_VERSION,
    filmRoute
)

app.use((req:Request, res: Response) => {
    res.status(404).json({
        error: "Not Found"
    })
})

app.use(errorMiddleware)