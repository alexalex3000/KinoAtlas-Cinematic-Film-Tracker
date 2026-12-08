import {NextFunction, Request, Response} from "express";
import {collectionServiceExample} from "./collection.service";
import {AuthorizedRequest} from "../../middleware/auth.middleware";

class CollectionController{
    async getUserCollections(req: AuthorizedRequest, res: Response, next: NextFunction){
        try{
            const id = req.user!.id

            const result = await collectionServiceExample.getUserCollections(id)

            return res.status(200).json({
                success: true,
                collections: result
            })
        } catch (e){
            next(e)
        }
    }
}

export const collectionControllerExample = new CollectionController()