import { google } from '@ai-sdk/google';
import { generateText } from 'ai';


const MODEL_NAME = 'gemini-2.0-flash';
const model = google(MODEL_NAME);
export class ChatModel {
    async send(prompt: string): Promise<string> {
        const { text } = await generateText({
            model,
            prompt,
        });
        return text;
    }
}
