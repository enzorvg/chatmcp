import { Request, Response } from 'express';


export class ChatController {
     public chat(req: Request, res: Response): void {
        const date = new Date;
        const seconds = date.getSeconds();
        const minutes = date.getMinutes();
        const hours = date.getHours() + 2;

    
        res.send('Bonjour. Il est '+ hours +':'+ minutes+ ':'+ seconds +'.');
    }
}

export const chatController :  ChatController  = new ChatController;

