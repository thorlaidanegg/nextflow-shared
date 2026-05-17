import { z } from "zod"
import { AssetRefInputSchema, AssetRefSchema } from "../schemas/asset"
import type { NodeConfig } from "../contracts/node"

export const uploadVideoNodeConfig = {
  type:          "upload_video" as const,
  version:       1,
  category:      "input",
  label:         "Upload Video",
  description:   "Upload a video asset to use as input for downstream nodes.",
  capabilities:  ["video-output"],
  inputStrategy: "all",
  inputSchema:   z.object({ video: AssetRefSchema.optional() }),
  outputSchema:  z.object({ video: AssetRefInputSchema }),
  io: {
    inputs:  [],
    outputs: [{ id: "video", label: "Video", dataType: "asset:video" }],
  },
  costModel: { type: "fixed" as const, credits: 0 },
  providers: [],
  limits: { maxFileSizeMb: 200, maxDurationSecs: 300 },
  ui: {
    fields: [
      { key: "video", label: "Video", type: "video-upload" as const, required: true },
    ],
  },
} satisfies NodeConfig
