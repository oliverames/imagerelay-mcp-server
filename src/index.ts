#!/usr/bin/env node

import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { resolveApiKey } from "./op-fallback.js";
import { registerUserTools } from "./tools/users.js";
import { registerFolderTools } from "./tools/folders.js";
import { registerFileTools } from "./tools/files.js";
import { registerCollectionTools } from "./tools/collections.js";
import { registerQuickLinkTools } from "./tools/quick-links.js";
import { registerKeywordTools } from "./tools/keywords.js";
import { registerWebhookTools } from "./tools/webhooks.js";
import { registerProductTools } from "./tools/products.js";
import { registerLinkTools } from "./tools/links.js";
import { registerInvitedUserTools } from "./tools/invited-users.js";
import { registerPermissionTools } from "./tools/permissions.js";
import { registerCustomAttributeTools } from "./tools/custom-attributes.js";

const server = new McpServer({
  name: "imagerelay-mcp-server",
  version: "2.0.4",
});

server.registerTool(
  "ir_auth_status",
  {
    description:
      "Check whether the Image Relay MCP server has an API key configured.",
    inputSchema: {},
  },
  async () => ({
    content: [
      {
        type: "text" as const,
        text: process.env.IMAGERELAY_API_KEY
          ? "Image Relay MCP server has an API key configured."
          : "Image Relay MCP server is running in discovery-only mode. Set IMAGERELAY_API_KEY, then restart the MCP server before calling API tools.",
      },
    ],
  })
);

// Register all tool domains
registerUserTools(server);
registerFolderTools(server);
registerFileTools(server);
registerCollectionTools(server);
registerQuickLinkTools(server);
registerKeywordTools(server);
registerWebhookTools(server);
registerProductTools(server);
registerLinkTools(server);
registerInvitedUserTools(server);
registerPermissionTools(server);
registerCustomAttributeTools(server);

async function main(): Promise<void> {
  const onePasswordReference = process.env.IMAGERELAY_API_KEY_OP_REF;
  if (onePasswordReference) {
    resolveApiKey("IMAGERELAY_API_KEY", onePasswordReference);
  }
  if (!process.env.IMAGERELAY_API_KEY) {
    console.error(
      "WARNING: IMAGERELAY_API_KEY environment variable is required for API calls.\n" +
        "Starting in discovery-only mode. Generate a key in Image Relay: My Account > API Keys."
    );
  }

  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error("imagerelay-mcp-server running via stdio");
}

main().catch((error) => {
  console.error("Fatal error:", error);
  process.exit(1);
});
