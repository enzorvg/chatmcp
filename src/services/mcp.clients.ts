import { z } from 'zod';
import { Experimental_StdioMCPTransport as StdioClientTransport } from 'ai/mcp-stdio';
import {
  experimental_createMCPClient as createMCPClient,
  ToolSet,
} from 'ai';
import mcpServers from '../../mcp-servers.json';
import 'dotenv/config';

const mcpServerSchema = z.object({
  name: z.string(),
  version: z.string(),
  command: z.string(),
  args: z.array(z.string())
});

type MCPServerConfig = z.infer<typeof mcpServerSchema>;
type LocalMCPClient = Awaited<ReturnType<typeof createMCPClient>>;

export class MCPClients {
  private static clients: LocalMCPClient[] = [];
  private static _tools: ToolSet = {};

  public static get tools(): ToolSet {
    return this._tools;
  }

 public static async connectAll(): Promise<void> {
  const servers: MCPServerConfig[] = z.array(mcpServerSchema).parse(mcpServers);

  const basePath = process.env.MCP_SERVERS_PATH;
  if (!basePath) {
    throw new Error('MCP_SERVERS_PATH non définie.');
  }

  for (const server of servers) {
    try {
      const resolvedArgs = server.args.map(arg =>
        arg.replace('$MCP_SERVERS_PATH', basePath)
      );

      const transport = new StdioClientTransport({
        command: server.command,
        args: resolvedArgs
      });

      const client = await createMCPClient({ transport });
      const tools = await client.tools();

      this._tools = { ...this._tools, ...tools };
      this.clients.push(client);

      console.log(`Connecté au serveur MCP : ${server.name}`);
    } catch (error) {
      console.error(`Échec de connexion au serveur MCP ${server.name} :`, error);
      throw error;
    }
  }
}

  public static async closeAll(): Promise<void> {
    for (const client of this.clients) {
      try {
        await client.close();
      } catch (error) {
        console.warn(' Erreur lors de la fermeture d un client MCP :', error);
      }
    }

    this.clients = [];
    this._tools = {};
    console.log('Tous les clients MCP ont été fermés.');
  }
}
