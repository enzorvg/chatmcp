import { google } from '@ai-sdk/google';
import { generateText, ModelMessage, stepCountIs, StepResult, ToolSet } from 'ai';
import { ChatRepository } from './chat.repository';
import { MCPClients } from '../services/mcp.clients';

const MODEL_NAME = 'gemini-2.0-flash';
const model = google(MODEL_NAME);

export class ChatModel {
    _chatId: string;
    static repository: ChatRepository<ModelMessage> = new ChatRepository();
    private static _tools: ToolSet | null = null;
    private static _osmServertools : ToolSet | null = null;

    constructor(chatId?: string) {
        if (chatId) {
            const existingChat = ChatModel.repository.find(chatId);
            if (!existingChat) throw new Error("Conversation introuvable");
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
        ChatModel.repository.addMessages(this._chatId, [{ role: 'user', content: prompt }]);
    }

    private async createGenerationConfig(toolCallNotification?: (toolName: string) => void) {
        console.dir(MCPClients.tools, {depth : null})
        return {
                model,
                messages: ChatModel.repository.find(this._chatId),
                tools: MCPClients.tools,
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
        ChatModel.repository.addMessages(this._chatId, response.messages);
        return text;
    }
}