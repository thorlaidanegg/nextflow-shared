import { z } from "zod"
import type { NodeConfig } from "../contracts/node"

export const stickyNoteNodeConfig = {
  type:          "sticky_note" as const,
  version:       1,
  category:      "utility",
  label:         "Sticky Note",
  description:   "A canvas annotation note — never executed.",
  capabilities:  [],
  inputStrategy: "all" as const,
  inputSchema:   z.object({}),
  outputSchema:  z.object({}),
  io: { inputs: [], outputs: [] },
  costModel: { type: "fixed" as const, credits: 0 },
  providers: [],
  ui: { fields: [] },
} satisfies NodeConfig
