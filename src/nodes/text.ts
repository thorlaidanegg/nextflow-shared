import { z } from "zod"
import type { NodeConfig } from "../contracts/node"

export const textNodeConfig = {
  type:          "text" as const,
  version:       1,
  category:      "input",
  label:         "Text",
  description:   "A static text value that flows into connected nodes.",
  capabilities:  ["text-output"],
  inputStrategy: "all",
  inputSchema:   z.object({ text: z.string().default("") }),
  outputSchema:  z.object({ text: z.string() }),
  io: {
    inputs:  [],
    outputs: [{ id: "text", label: "Text", dataType: "text" }],
  },
  costModel: { type: "fixed" as const, credits: 0 },
  providers: [],
  ui: {
    fields: [
      { key: "text", label: "Text", type: "textarea" as const, required: false, placeholder: "Enter text…", defaultValue: "" },
    ],
  },
} satisfies NodeConfig
