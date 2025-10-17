import { Request, Response } from 'express';
import { ChatView } from './views/chat';
import { ChatModel } from './chat.model';
import { ChatItemView } from './views/chat.items';


class ChatController {
    public chat(req: Request, res: Response): void {
    const idParam = req.params.id;
    let chatModel: ChatModel;

    try {
        if (idParam) {
            chatModel = new ChatModel(idParam);
        } else {
            chatModel = new ChatModel();
        }

        const messages = chatModel.messages;

        res.send(ChatView({ id: chatModel.id, messages }));

    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    } catch (error) {
        const newChat = new ChatModel();
        res.send(ChatView({ id: newChat.id, messages: [] }));
    }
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
    const chatModel = new ChatModel(id)
    const answer = await chatModel.fetchAnswer();
     const safeAnswer =
            typeof answer === 'string' ? answer.replace(/\n/g, 'RENDER-MD-LF') : answer;

    res.send(safeAnswer);
}

}

export const chatController = new ChatController();


