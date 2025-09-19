import express, { urlencoded } from 'express';
import { chatController } from './chat.controller';
import { z } from 'zod';

const Prompt = z.object({
    prompt: z.string().min(1)
});

export const chatRouter = express.Router();

chatRouter.get('/', chatController.chat);
chatRouter.post('/send/:id', urlencoded(), (req, res, next) => {
    // eslint-disable-next-line no-useless-catch
    try {
        Prompt.parse(req.body);
        next();
    } catch (error) {
        throw error
    }
}, chatController.sendPrompt);

