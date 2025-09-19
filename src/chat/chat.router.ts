import express from 'express';
import { chatController } from './chat.controller';


export const chatRouter = express.Router();

chatRouter.get('/', chatController.chat);
chatRouter.post('/send/:id', chatController.sendPrompt);

