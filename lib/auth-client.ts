import {
  inferAdditionalFields,
  magicLinkClient,
  organizationClient,
} from "better-auth/client/plugins";
import { createAuthClient } from "better-auth/react";


export const authClient = createAuthClient({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  plugins: [
    magicLinkClient(),
    organizationClient(),
    inferAdditionalFields({
      user: {
        role: {
          type: "string",
          enum: ["super_admin", "admin", "editor", "viewer", "user"],
        },
        scopes: {
          type: "string[]",
        },
        organizationId: {
          type: "string",
        },
        agentId: {
          type: "string",
        },
      },
    }),
  ],
});
