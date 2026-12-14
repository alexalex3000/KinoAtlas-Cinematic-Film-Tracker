import {AuthorizedRequest} from "../../middleware/auth.middleware";
import {NextFunction, Response} from "express";
import {userServiceExample} from "./user.service";

class UserController{
    async getMe(req: AuthorizedRequest, res: Response, next: NextFunction){
        try{
            const id = req.user!.id

            const user = await userServiceExample.getUserById(id)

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
}

export const userControllerExample = new UserController()