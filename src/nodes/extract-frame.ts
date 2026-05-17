import { z } from "zod"
import { AssetRefSchema } from "../schemas/asset"
import type { NodeConfig } from "../contracts/node"

export const extractFrameNodeConfig = {
  type:          "extract_frame" as const,
  version:       1,
  category:      "utility",
  label:         "Extract Frame",
  description:   "Extract a single frame from a video at a given timestamp.",
  capabilities:  ["video-input", "image-output"],
  inputStrategy: "all",

  inputSchema: z.object({
    video:     AssetRefSchema,
    timestamp: z.preprocess((v) => {
      if (typeof v === "string" && v.trim().endsWith("%")) return v.trim()
      const n = Number(v)
      return Number.isFinite(n) ? String(n) : "0"
    }, z.string()).default("0"),
  }),

  outputSchema: z.object({ image: AssetRefSchema }),

  io: {
    inputs: [
      { id: "video",     label: "Video",     dataType: "asset:video", required: true  },
      { id: "timestamp", label: "Timestamp", dataType: "text",        required: false },
    ],
    outputs: [{ id: "image", label: "Frame", dataType: "asset:image" }],
  },

  costModel: { type: "fixed" as const, credits: 1 },
  providers: [{ id: "ffmpeg-extract-frame", timeout: 30_000, retries: 2 }],

  ui: {
    fields: [
      { key: "timestamp", label: "Timestamp", type: "text" as const, required: false, defaultValue: "0", placeholder: "0 or 00:00:05 or 10%" },
    ],
  },
} satisfies NodeConfig
