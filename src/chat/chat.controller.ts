import { Request, Response } from 'express';
import { ChatView } from './views/chat';
import { ChatModel } from './chat.model';


class ChatController {
    public chat(req: Request, res: Response): void {
        const chatModel = new ChatModel(); 
        const id = chatModel.id;
        res.send(ChatView({ id }));
    }

    public sendPrompt(req: Request, res: Response): void {
        console.log(req.body)
        res.send("<p>coucou</p>");
    }
}

export const chatController = new ChatController();


