import { google } from '@ai-sdk/google';
import { generateText, stepCountIs, StepResult, ToolSet } from 'ai';
import { chatRepository } from './chat.repository';
import { MCPClients } from '../services/mcp.clients';
import { Chat } from './chat';

const MODEL_NAME = 'gemini-2.0-flash';
const model = google(MODEL_NAME);

export class ChatModel {
    _chatId: string;
    private static _tools: ToolSet | null = null;
    private static _osmServertools : ToolSet | null = null;

    public useTools : boolean = true ;


    static async create(userId: string, chatId?: string): Promise<ChatModel> {
        if (chatId) {
            const existingChat = chatRepository.find(chatId);
            if (!existingChat) throw new Error("Conversation introuvable");
        } else {
            chatId = await chatRepository.create(userId);
        }        return new ChatModel(chatId);
    }

    private constructor(chatId: string) {
        this._chatId = chatId;
    }

    get id(): string {
        return this._chatId;
    }

    get chat(): Promise<Chat> {
        return  chatRepository.find(this._chatId);
    }

    async addPrompt(prompt: string): Promise<void> {
        await chatRepository.addMessages(this._chatId, [{ role: 'user', content: prompt }]);
    }

   private async createGenerationConfig(toolCallNotification?: (toolName: string) => void) {
    return {
            model,
            messages: (await chatRepository.find(this._chatId)).messages,
            tools: this.useTools ? MCPClients.tools : {},
            stopWhen: stepCountIs(10),
            onStepFinish: (result: StepResult<ToolSet>) => {
                if (toolCallNotification && result.dynamicToolCalls) {
                    for (const toolCall of result.dynamicToolCalls) {
                        toolCallNotification(toolCall.toolName);
                        }
                    }
                },
            }
    }


     async fetchAnswer(toolCallNotification?: (toolName: string) => void): Promise<string> {
        const config = await this.createGenerationConfig(toolCallNotification);
        const { text, response } = await generateText(config);
        await chatRepository.addMessages(this._chatId, response.messages);
        return text;
    }
}