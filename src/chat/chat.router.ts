import express, { urlencoded } from 'express';
import { chatController } from './chat.controller';
import { z } from 'zod';
import { validateBody } from '../utils/validator';

const Prompt = z.object({
    prompt: z.string().min(1)
});

export const chatRouter = express.Router();

chatRouter.get('/{:id}', chatController.chat);
chatRouter.post('/send/:id', urlencoded(), validateBody(Prompt) ,chatController.sendPrompt);
chatRouter.get('/query/:id', chatController.query)
