import { z } from 'zod';
import { Experimental_StdioMCPTransport as StdioClientTransport } from 'ai/mcp-stdio';
import { experimental_createMCPClient as createMCPClient, ToolSet } from 'ai';
import mcpServers from '../../mcp-servers.json';

const mcpServerSchema = z.object({
  name: z.string(),
  version: z.string(),
  command: z.string(),
  args: z.array(z.string())
});

// Type inféré
type MCPServerConfig = z.infer<typeof mcpServerSchema>;

const servers: MCPServerConfig[] = z.array(mcpServerSchema).parse(mcpServers);

export async function initMCPClients(): Promise<Record<string, ToolSet>> {
  const toolSets: Record<string, ToolSet> = {};

  for (const server of servers) {
    const transport = new StdioClientTransport({
      command: server.command,
      args: server.args
    });

    const client = await createMCPClient({ transport });
    toolSets[server.name] = await client.tools();
  }

  return toolSets;
}
