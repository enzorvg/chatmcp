import { google } from '@ai-sdk/google';
import { generateText, ModelMessage } from 'ai';
import { ChatRepository } from './chat.repository';


const MODEL_NAME = 'gemini-2.0-flash';
const model = google(MODEL_NAME);

export class ChatModel {
    _chatId : string;
    static repository : ChatRepository<ModelMessage> = new ChatRepository;

     constructor(chatId?: string) {
        if (chatId) {
            const existingChat = ChatModel.repository.find(chatId);
            if (!existingChat) {
                throw new Error("Conversation introuvable");
            }
            this._chatId = chatId;
        } else {
            this._chatId = ChatModel.repository.create([]);
        }
    }

    get id(): string {
    return this._chatId;
    }

     get messages(): ModelMessage[] {
        return ChatModel.repository.find(this._chatId);
    }
    
    addPrompt(prompt: string): void {
        ChatModel.repository.addMessages(this._chatId,[{role : 'user', content: prompt }])
    }
    private createGenerationConfig(): GenerationConfig {
        return {
            model,
            messages: ChatModel.repository.find(this._chatId),
        }
    }
    async fetchAnswer(): Promise<string> {
        const { text , response } = await generateText(this.createGenerationConfig());
        ChatModel.repository.addMessages(this._chatId, response.messages)
    
        return text;
    }

}
