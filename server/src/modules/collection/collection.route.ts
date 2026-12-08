import {Router} from "express";
import {collectionControllerExample} from "./collection.controller";
import {authMiddleware} from "../../middleware/auth.middleware";

export const collectionRoute = Router()

collectionRoute
    .route("me/collections")
    .get(authMiddleware, collectionControllerExample.getUserCollections)
