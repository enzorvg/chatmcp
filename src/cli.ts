import { ChatModel } from './chat/chat.model';
import { createInterface } from "readline/promises";
const COLOR_ANSWER = '\x1b[96m';
const COLOR_USER = '\x1b[92m';
const COLOR_DEFAULT = '\x1b[0m'; // blanc par défaut
    
const readLine = createInterface({
    input: process.stdin,
    output: process.stdout
});

async function main() {
    const chat = new ChatModel();
    let fin : boolean = false;
    while(fin == false)
    {

        const conv  = await readLine.question(COLOR_USER + " ER :" + COLOR_DEFAULT)
        if(conv == "")
        {
            fin = true
            process.exit()
        }
        chat.addPrompt(conv);
        const answer = await chat.fetchAnswer();
        console.log(COLOR_ANSWER+ " Hugo :" + answer);
    }
    
}

main();