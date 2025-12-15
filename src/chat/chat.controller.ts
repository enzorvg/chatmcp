import { Request, Response } from 'express';
import { ChatView } from './views/chat';
import { ChatModel } from './chat.model';
import { ChatItemView } from './views/chat.items';
import { userController } from '../user/user.controller';
import { idAsString } from '../utils/id-as-string';
import { ChatDisplay, ChatTitleEdit } from './views/chat-title';
import { chatRepository } from './chat.repository';
import { ChatCount, ChatList, ChatListPage } from './views/chat-list-page';
import { ChatSearchForm } from './views/chat-search-form';

class ChatController {

    public async chat(req: Request, res: Response): Promise<void> {
        const idChat = req.params.id;
        const user = userController.getUserFromSession(req);

        try {
            let chatModel: ChatModel;
            if (idChat) {
                chatModel = await ChatModel.create(idAsString(user._id), idChat);
            } else {
                chatModel = await ChatModel.create(idAsString(user._id));
            }
            const messages = (await chatModel.chat).messages;
            res.send(ChatView({ id: chatModel.id, messages, user }));
        // eslint-disable-next-line @typescript-eslint/no-unused-vars
        } catch (error) {
            const newChat = await ChatModel.create(idAsString(user._id));
            res.send(ChatView({ id: newChat.id, messages: [], user }));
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
        let notifications = "";
        const toolCallNotification = (toolName: string) => {
            const notification = `\`\`\`Notification d'outil : ${toolName}\`\`\``;
            notifications += notification + '\n';
        };
    
        const answer = await chatModel.fetchAnswer(toolCallNotification);
        const response = notifications + '\n' + answer;
        const safeAnswer = response.replace(/\n/g, 'RENDER-MD-LF');
        res.send(safeAnswer);
    }


    public async newChat(req: Request, res: Response):Promise<void>{
        const user = userController.getUserFromSession(req);
        const chatModel = await ChatModel.create(idAsString(user._id));
        const messages = (await chatModel.chat).messages;
        res.send(ChatView({ id: chatModel.id, messages, user }));
    }

    public editTitle(req: Request, res: Response): void {
        const id = req.params.id
        const title = (req.query.title as string) ?? "";
        res.send(ChatTitleEdit({ id , title }));
    }


    public async updateTitle(req: Request, res: Response): Promise<void> {
        const id = req.params.id
        let title = (req.body.title as string) ?? "";
        const result = await chatRepository.updateTitle(id, title);
        if(result)
        {
            const conv = await chatRepository.find(id)
            title = conv.title
        }
        else{
            throw new Error("Erreur update")
        }
             
        res.send(ChatDisplay({id , title}));
    }

    public async list(req: Request, res: Response): Promise<void> {
        const user = userController.getUserFromSession(req);
        if (!user) {
            res.redirect("/login");
            return;
        }
        let page = Number(req.query.page);
        const searchText = typeof req.query.searchText === "string" ? req.query.searchText : "";

        console.log(searchText)

         if (!page || page < 1) page = 1;
        const pageSize = 5;
        const { count, chatInfos } = await chatRepository.aggregateByUserId(
            idAsString(user._id),
            pageSize,
            page,
            searchText
        );
        const isHtmx = req.headers["hx-request"] !== undefined;
       if (isHtmx) {
        const listHtml = await ChatList({ chatInfos, page, totalCount: count, searchText });
        const countHtml = await ChatCount({ user, chatInfos , searchText , totalCount: count});
        res.send(listHtml + countHtml);
        return;
        }
        res.send(
            ChatListPage({
                user,
                chatInfos,
                count,
                page,
                searchText
            })
        );
    }

    public async searchForm(req: Request, res: Response): Promise<void> {
    res.send(ChatSearchForm());
    }

    public async delete(req: Request, res: Response): Promise<void> {
        const chatId = req.params.id;
        const user = userController.getUserFromSession(req);

        try {
            const deleted = await chatRepository.delete(chatId);
            const searchText = typeof req.query.searchText === "string" ? req.query.searchText : "";
            let page = Number(req.query.page);

             if (!page || page < 1) page = 1;
            const pageSize = 5;
            const { count, chatInfos } = await chatRepository.aggregateByUserId(
                idAsString(user._id),
                pageSize,
                page,
                searchText
                );
            if (deleted) {
                const listHtml = await ChatList({ chatInfos, page, totalCount: count, searchText });
                const countHtml = await ChatCount({ user, chatInfos , searchText , totalCount: count});
                res.send(listHtml + countHtml);
            } else {
                res.sendStatus(404);
            }
        } catch (err) {
            console.error("Erreur delete:", err);
            res.sendStatus(204);
        }
    }

}

export const chatController = new ChatController();


