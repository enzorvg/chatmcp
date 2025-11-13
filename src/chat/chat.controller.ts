import { Request, Response } from 'express';
import { ChatView } from './views/chat';
import { ChatModel } from './chat.model';
import { ChatItemView } from './views/chat.items';
import { userController } from '../user/user.controller';
import { idAsString } from '../utils/id-as-string';


class ChatController {

    public async chat(req: Request, res: Response): Promise<void> {
        const idChat = req.params.id;
        let chatModel: ChatModel;
        const user = userController.getUserFromSession(req);
        

        try {
            if (idChat) {
                chatModel = await ChatModel.create(idAsString(user._id),idChat);
            } else {
                chatModel = await ChatModel.create(idAsString(user._id));
            }

            const messages = (await chatModel.chat).messages;

            res.send(ChatView({ id: chatModel.id, messages, user }));

        // eslint-disable-next-line @typescript-eslint/no-unused-vars
        } catch (error) {
            const newChat = await ChatModel.create(idAsString(user._id));;
            res.send(ChatView({ id: newChat.id, messages: [] , user}));
        }
}


    public async sendPrompt(req: Request, res: Response): Promise<void> {
        const idChat = req.params.id as string;
        const { prompt , useTools} = req.body;
        const user = userController.getUserFromSession(req);


        const chatModel = await ChatModel.create(idAsString(user._id),idChat);
        chatModel.addPrompt(prompt);

        res.send(ChatItemView({ prompt, useTools, chatId: idChat}));
    }

public async query(req: Request, res: Response): Promise<void> {
    const idChat = req.params.id as string;
    const user = userController.getUserFromSession(req);

    const chatModel = await ChatModel.create(idAsString(user._id),idChat);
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


