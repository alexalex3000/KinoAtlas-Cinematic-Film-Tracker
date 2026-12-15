import {Request, Response, NextFunction} from "express";
import {ZodError} from "zod";
import {MulterError} from "multer";

export class HttpError extends Error {
    constructor(
        public readonly statusCode: number,
        message: string
    ) {
        super(message);
        this.name = "HttpError";
    }
}

export const errorMiddleware = (err: Error, req: Request, res: Response, next: NextFunction) => {
    if (err instanceof ZodError) {
        return res.status(400).json({
            success: false,
            error: err.issues.map((issue) => ({
                field: issue.path.join("."),
                message: issue.message,
            })),
        });
    }

    if (err instanceof MulterError) {
        const message =
            err.code === "LIMIT_FILE_SIZE"
                ? "File size exceeds 5MB limit"
                : err.message;

        return res.status(400).json({
            success: false,
            error: { message },
        });
    }

    if (err instanceof HttpError) {
        return res.status(err.statusCode).json({
            success: false,
            error: {
                message: err.message,
            }
        });
    }

    res.status(500).json({success: false, error: {message: err.message ?? "Something went wrong"}});
}