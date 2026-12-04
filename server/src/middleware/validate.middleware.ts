import {z} from "zod";
import {NextFunction, Request, Response} from "express";

interface ValidateType{
    body: z._ZodType,
}

export const validateMiddleware = (validateData: ValidateType) => {
    return async (req: Request, res: Response, next:NextFunction)=> {
        try{
            req.body = validateData.body.parse(req.body);
            next()
        } catch (e){
            next(e)
        }
    }
}