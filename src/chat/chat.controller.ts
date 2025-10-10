import { Request, Response } from 'express';
import { ChatView } from './views/chat';
import { ChatModel } from './chat.model';
import { ChatItemView } from './views/chat.items';


class ChatController {
    public chat(req: Request, res: Response): void {
        const chatModel = new ChatModel(); 
        const id = chatModel.id;
        res.send(ChatView({ id }));
    }

     public async sendPrompt(req: Request, res: Response): Promise<void> {
    const id = req.params.id as string;
    const { prompt } = req.body;

    const chatModel = new ChatModel(id);
    chatModel.addPrompt(prompt);
    res.send(ChatItemView({ prompt, chatId: id }));
}

public async query(req: Request, res: Response): Promise<void> {
    const id = req.params.id as string;
    const chatModel = new ChatModel(id);
    const answer = await chatModel.fetchAnswer();
    res.send(answer);
}

}

export const chatController = new ChatController();


