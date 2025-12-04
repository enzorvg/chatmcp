import { Request, Response, NextFunction } from "express";
import { chatRepository } from "./chat.repository";
import { userController } from "../user/user.controller";

export async function isChatOwner(req: Request, res: Response, next: NextFunction): Promise<void> {
    const user = userController.getUserFromSession(req);
    if (!user || !user._id) {

    return res.redirect("/user/login");
    
    }
    if(!req.params.id)
    {
      next()
      return;
    }
    const result = await chatRepository.getChatbyUser(user._id, req.params.id)
    if(result){
        next()
    }
    else{
        throw new Error("Le user ne correspond pas au chat ")
    }

}