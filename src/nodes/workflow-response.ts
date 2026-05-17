import { z } from "zod"
import type { NodeConfig } from "../contracts/node"

export const workflowResponseNodeConfig = {
  type:          "workflow_response" as const,
  version:       1,
  category:      "io",
  label:         "Workflow Response",
  description:   "Terminal node that defines the public API response. Accepts any upstream output.",
  capabilities:  [],
  inputStrategy: "all",

  inputSchema:  z.record(z.string(), z.unknown()),
  outputSchema: z.record(z.string(), z.unknown()),

  io: {
    inputs:  [{ id: "result", label: "Result", dataType: "any" as const, required: false, multiple: true }],
    outputs: [],
  },

  costModel: { type: "fixed" as const, credits: 0 },
  providers: [],
  ui: { fields: [] },
} satisfies NodeConfig
