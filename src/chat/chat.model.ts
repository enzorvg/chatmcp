import { google } from '@ai-sdk/google';
import { generateText, ModelMessage } from 'ai';
import { ChatRepository } from './chat.repository';
import { addAbortListener } from 'events';


const MODEL_NAME = 'gemini-2.0-flash';
const model = google(MODEL_NAME);

export class ChatModel {
    _chatId : string;
    static repository : ChatRepository<ModelMessage> = new ChatRepository;

     constructor(){
        this._chatId = ChatModel.repository.create([]);

     }

    get id(): string {
    return this._chatId;
    }
    async send(prompt: string): Promise<string> {
        ChatModel.repository.addMessages(this._chatId,[{role : 'user', content: prompt }])
        const { text , response } = await generateText({
            model,
            messages: ChatModel.repository.find(this._chatId),
        });
        ChatModel.repository.addMessages(this._chatId, response.messages)
    
        return text;
    }
}
