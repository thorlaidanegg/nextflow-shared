import { z } from "zod"
import { AssetRefInputSchema, AssetRefSchema } from "../schemas/asset"
import type { NodeConfig } from "../contracts/node"

export const mergeAvNodeConfig = {
  type:          "merge_av" as const,
  version:       1,
  category:      "utility",
  label:         "Merge A/V",
  description:   "Combine a video stream with an audio track into a single output.",
  capabilities:  ["video-input", "audio-input", "video-output"],
  inputStrategy: "all",

  inputSchema: z.object({
    video:        AssetRefInputSchema,
    audio:        AssetRefInputSchema,
    audio_volume: z.number().min(0).max(2).optional(),
  }),

  outputSchema: z.object({ video: AssetRefSchema }),

  io: {
    inputs: [
      { id: "video",        label: "Video",        dataType: "asset:video", required: true  },
      { id: "audio",        label: "Audio",        dataType: "asset:audio", required: true  },
      { id: "audio_volume", label: "Audio Volume", dataType: "number",      required: false },
    ],
    outputs: [{ id: "video", label: "Video", dataType: "asset:video" }],
  },

  costModel: { type: "fixed" as const, credits: 2 },
  providers: [{ id: "ffmpeg-merge-av", timeout: 120_000, retries: 2 }],
  limits: { maxDurationSecs: 600 },
  ui: { fields: [] },
} satisfies NodeConfig
