import type {} from "multer";
import { z } from "zod";
import { NextFunction, Request, Response } from "express";

interface ValidateType {
    body?: z.ZodType;
    file?: z.ZodType;
    query?: z.ZodType;
    params?: z.ZodType;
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

            if (validateData.query) {
                res.locals.query = validateData.query.parse(req.query);
            }

            if (validateData.params) {
                res.locals.params = validateData.params.parse(req.params);
            }

            next();
        } catch (e) {
            next(e);
        }
    };
};