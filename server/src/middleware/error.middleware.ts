import {Request, Response, NextFunction} from "express";
import {ZodError} from "zod";

export const errorMiddleware = (err: Error, req: Request, res: Response, next: NextFunction) => {
    if (err instanceof ZodError) {
        return res.status(400).json({
            success: false,
            errors: err.issues.map((issue) => ({
                field: issue.path.join("."),
                message: issue.message,
            })),
        });
    }

    res.status(500).json({success: false, message: err.message ?? "Something went wrong"});
}