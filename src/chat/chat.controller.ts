import { Request, Response } from 'express';
import { ChatView } from './views/chat';
import { ChatModel } from './chat.model';
import { ChatItemView } from './views/chat.items';
import { userController } from '../user/user.controller';


class ChatController {
    public chat(req: Request, res: Response): void {
    const idParam = req.params.id;
    let chatModel: ChatModel;
    const user = userController.getUserFromSession(req);
    

    try {
        if (idParam) {
            chatModel = new ChatModel(idParam);
        } else {
            chatModel = new ChatModel();
        }

        const messages = chatModel.messages;

        res.send(ChatView({ id: chatModel.id, messages, user }));

    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    } catch (error) {
        const newChat = new ChatModel();
        res.send(ChatView({ id: newChat.id, messages: [] , user}));
    }
}


    public async sendPrompt(req: Request, res: Response): Promise<void> {
        const id = req.params.id as string;
        const { prompt , useTools} = req.body;

        const chatModel = new ChatModel(id);
        chatModel.addPrompt(prompt);

        res.send(ChatItemView({ prompt, useTools, chatId: id}));
    }

public async query(req: Request, res: Response): Promise<void> {
    const id = req.params.id as string;
    const chatModel = new ChatModel(id);
    const useTool = req.query.useTools;

    let notifications = "";

    const toolCallNotification = (toolName: string) => {
        const notification = `\`\`\`Notification d'outil : ${toolName}\`\`\``;
        notifications += notification + '\n';
    };

    
    console.log(useTool)
    chatModel.useTools = useTool == "on";

    const answer = await chatModel.fetchAnswer(toolCallNotification);

    const response = notifications + '\n' + answer;

    const safeAnswer = response.replace(/\n/g, 'RENDER-MD-LF');

    res.send(safeAnswer);
}

}

export const chatController = new ChatController();


