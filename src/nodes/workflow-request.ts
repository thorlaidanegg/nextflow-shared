import { z } from "zod"
import type { NodeConfig } from "../contracts/node"

export const workflowRequestNodeConfig = {
  type:          "workflow_request" as const,
  version:       1,
  category:      "io",
  label:         "Workflow Request",
  description:   "Entry point for public API calls. Defines the inputs this workflow accepts.",
  capabilities:  [],
  inputStrategy: "all",

  inputSchema: z.object({
    fields: z.array(
      z.object({ key: z.string(), label: z.string(), required: z.boolean().optional() })
    ).default([]),
  }),

  outputSchema: z.record(z.string(), z.unknown()),

  io: { inputs: [], outputs: [] },

  costModel: { type: "fixed" as const, credits: 0 },
  providers: [],

  ui: {
    fields: [
      { key: "fields", label: "Input Fields", type: "text" as const, required: false, placeholder: "Defined via API schema", defaultValue: [] },
    ],
  },
} satisfies NodeConfig
