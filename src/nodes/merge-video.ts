import { z } from "zod"
import { AssetRefInputSchema, AssetRefSchema } from "../schemas/asset"
import type { NodeConfig } from "../contracts/node"

export const mergeVideoNodeConfig = {
  type:          "merge_video" as const,
  version:       1,
  category:      "utility",
  label:         "Merge Video",
  description:   "Concatenate 2 or more video clips into a single output.",
  capabilities:  ["video-input", "video-output", "multi-input"],
  inputStrategy: "ordered",

  inputSchema: z.object({
    videos:     z.array(AssetRefInputSchema).min(2),
    transition: z.enum(["fade", "dissolve", "cut", "wipe", "slide"]).optional(),
  }),

  outputSchema: z.object({ video: AssetRefSchema }),

  io: {
    inputs: [
      { id: "videos",     label: "Videos",     dataType: "asset:video[]", required: true,  multiple: true },
      { id: "transition", label: "Transition",  dataType: "text",          required: false },
    ],
    outputs: [{ id: "video", label: "Video", dataType: "asset:video" }],
  },

  costModel: { type: "fixed" as const, credits: 2 },
  providers: [{ id: "ffmpeg-merge-video", timeout: 120_000, retries: 2 }],
  limits: { maxDurationSecs: 600 },
  ui: { fields: [] },
} satisfies NodeConfig
