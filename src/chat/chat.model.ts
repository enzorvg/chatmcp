import { google } from '@ai-sdk/google';
import { generateText, ModelMessage, stepCountIs, StepResult, ToolSet } from 'ai';
import { ChatRepository } from './chat.repository';
import { Experimental_StdioMCPTransport as StdioClientTransport } from 'ai/mcp-stdio';
import { experimental_createMCPClient as createMCPClient } from 'ai';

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
        if (!ChatModel._tools) {
            const transport = new StdioClientTransport({
                command: 'node',
                args: ['/home/butinfo/mcp-servers/mcp-time/dist/server.js'],
            });
            const mcpClient = await createMCPClient({ transport });
            ChatModel._tools = await mcpClient.tools();
        }

        if (!ChatModel._osmServertools) {
            const transportOsm = new StdioClientTransport({
                command: '/home/butinfo/bin/uvx',
                args: ['osm-mcp-server'],
            });
            const osmClient = await createMCPClient({ transport: transportOsm });
            ChatModel._osmServertools = await osmClient.tools();
        }

        const allTools: ToolSet = {
            ...ChatModel._tools,
            ...ChatModel._osmServertools,
        };

        return {
            model,
            messages: ChatModel.repository.find(this._chatId),
            tools: allTools,
            stopWhen: stepCountIs(10),

            onStepFinish: (result: StepResult<ToolSet>) => {
                if (toolCallNotification && result.dynamicToolCalls) {
                    for (const toolCall of result.dynamicToolCalls) {
                        toolCallNotification(toolCall.toolName);
                    }
                }
            }
        };
    }


     async fetchAnswer(toolCallNotification?: (toolName: string) => void): Promise<string> {
        const config = await this.createGenerationConfig(toolCallNotification);
        const { text, response } = await generateText(config);
        ChatModel.repository.addMessages(this._chatId, response.messages);
        return text;
    }
}


