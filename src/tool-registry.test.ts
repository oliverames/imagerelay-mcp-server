import { describe, expect, it } from "vitest";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { registerCollectionTools } from "./tools/collections.js";
import { registerCustomAttributeTools } from "./tools/custom-attributes.js";
import { registerFileTools } from "./tools/files.js";
import { registerFolderTools } from "./tools/folders.js";
import { registerInvitedUserTools } from "./tools/invited-users.js";
import { registerKeywordTools } from "./tools/keywords.js";
import { registerLinkTools } from "./tools/links.js";
import { registerPermissionTools } from "./tools/permissions.js";
import { registerProductTools } from "./tools/products.js";
import { registerQuickLinkTools } from "./tools/quick-links.js";
import { registerUserTools } from "./tools/users.js";
import { registerWebhookTools } from "./tools/webhooks.js";

describe("tool registry", () => {
  it("registers 101 unique Image Relay API tools", () => {
    const server = new McpServer({ name: "registry-test", version: "0.0.0" });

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

    const toolNames = Object.keys(
      (server as unknown as { _registeredTools: Record<string, unknown> })
        ._registeredTools
    );

    expect(toolNames).toHaveLength(101);
    expect(new Set(toolNames).size).toBe(toolNames.length);
  });
});
