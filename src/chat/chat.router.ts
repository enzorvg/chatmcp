import express, { urlencoded } from 'express';
import { chatController } from './chat.controller';
import { z } from 'zod';
import { validateBody } from '../utils/validator';
import { connectionRequired } from '../user/user.middleware';
import { isChatOwner } from './chat.middleware';

const Prompt = z.object({
    prompt: z.string().min(1)
});

const Title = z.object(
    {
        title: z.string().min(1)
    }
)

export const chatRouter = express.Router();

chatRouter.use(connectionRequired);

chatRouter.get('/new', chatController.newChat)
chatRouter.get('/list', isChatOwner, chatController.list)
chatRouter.get('/searchForm', chatController.searchForm)
chatRouter.get('/{:id}', isChatOwner,  chatController.chat);
chatRouter.post('/send/:id', isChatOwner , urlencoded(), validateBody(Prompt) ,chatController.sendPrompt);
chatRouter.post('/delete/:id', isChatOwner, urlencoded(), chatController.delete)
chatRouter.get('/query/:id', isChatOwner,  chatController.query)
chatRouter.get('/:id/editTitle' ,isChatOwner ,chatController.editTitle)
chatRouter.post('/:id/editTitle' , isChatOwner, urlencoded(), validateBody(Title), chatController.updateTitle)