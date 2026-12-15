import type {} from "multer";
import { z } from "zod";
import { NextFunction, Request, Response } from "express";

interface ValidateType {
    body?: z._ZodType;
    file?: z._ZodType;
}

export const validateMiddleware = (validateData: ValidateType) => {
    return async (req: Request, res: Response, next: NextFunction) => {
        try {
            if (validateData.body) {
                req.body = validateData.body.parse(req.body);
            }

            if (validateData.file) {
                validateData.file.parse(req.file);
            }

            next();
        } catch (e) {
            next(e);
        }
    };
};