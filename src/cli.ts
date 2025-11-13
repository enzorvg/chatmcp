import { ChatModel } from './chat/chat.model';
import { createInterface } from 'readline/promises';
import { MCPClients } from './services/mcp.clients';
import { userRepository } from './user/user.repository';
import { ok } from 'assert';
import { idAsString } from './utils/id-as-string';

const COLOR_ANSWER = '\x1b[96m';
const COLOR_USER = '\x1b[92m';
const COLOR_DEFAULT = '\x1b[0m';

const readLine = createInterface({
  input: process.stdin,
  output: process.stdout,
});

async function main() {
  await MCPClients.connectAll(); 
  const user = await userRepository.findByUserName('lisa')
  ok(user)
  const chat = await ChatModel.create(idAsString(user._id));;
  let fin = false;

  try {
    while (!fin) {
      const conv = await readLine.question(COLOR_USER + ' ER : ' + COLOR_DEFAULT);

      if (conv.trim() === '') {
        fin = true;
        break;
      }

      chat.addPrompt(conv);

      const toolCallNotification = (toolName: string) => {
        console.log(`\`\`\`\n Utilisation de l outil : ${toolName}\n\`\`\``);
      };

      const answer = await chat.fetchAnswer(toolCallNotification);
      console.log(COLOR_ANSWER + ' Hugo : ' + answer + COLOR_DEFAULT);
    }
  } catch (error) {
    console.error(' Erreur dans le chat CLI :', error);
  } finally {
    await MCPClients.closeAll();
    readLine.close();
  }
}

main();
