import { Request, Response } from "express";
import { DiscussView } from "./views/discuss-page";
import { userController } from "../user/user.controller";

class DiscussController {
    public async discuss(req: Request, res: Response): Promise<void> {
        const user = userController.getUserFromSession(req);
        res.send(DiscussView({user}));
    }
}

export const discussController = new DiscussController();
