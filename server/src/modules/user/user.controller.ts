import {AuthorizedRequest} from "../../middleware/auth.middleware";
import {NextFunction, Response} from "express";
import {userServiceExample} from "./user.service";
import {HttpError} from "../../middleware/error.middleware";

class UserController{
    async getMe(req: AuthorizedRequest, res: Response, next: NextFunction){
        try{
            const id = req.user!.id

            const user = await userServiceExample.getUserById(id)

            if(!user){
                throw new HttpError(401, "User not found")
            }

            res.status(200).json({
                success: true,
                data: {
                    user
                }
            })
        } catch (e){
            next(e)
        }
    }

    async getMeStats(req: AuthorizedRequest, res: Response, next: NextFunction){
        try{
            const id = req.user!.id

            const stats = await userServiceExample.getUserStats(id)

            if(!stats){
                throw new HttpError(401, "User not found")
            }

            res.status(200).json({
                success: true,
                data: {
                    stats
                }
            })
        } catch (e){
            next(e)
        }
    }
}

export const userControllerExample = new UserController()