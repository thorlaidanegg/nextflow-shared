import { z } from "zod"
import { AssetRefInputSchema, AssetRefSchema } from "../schemas/asset"
import type { NodeConfig } from "../contracts/node"

export const extractAudioNodeConfig = {
  type:          "extract_audio" as const,
  version:       1,
  category:      "utility",
  label:         "Extract Audio",
  description:   "Extract the audio track from a video file.",
  capabilities:  ["video-input", "audio-output"],
  inputStrategy: "all",

  inputSchema: z.object({
    video:  AssetRefInputSchema,
    format: z.enum(["mp3", "wav", "aac", "ogg", "flac"]).optional(),
  }),

  outputSchema: z.object({ audio: AssetRefSchema }),

  io: {
    inputs: [
      { id: "video",  label: "Video",  dataType: "asset:video", required: true  },
      { id: "format", label: "Format", dataType: "text",        required: false },
    ],
    outputs: [{ id: "audio", label: "Audio", dataType: "asset:audio" }],
  },

  costModel: { type: "fixed" as const, credits: 1 },
  providers: [{ id: "ffmpeg-extract-audio", timeout: 60_000, retries: 2 }],
  limits: { maxDurationSecs: 600 },
  ui: { fields: [] },
} satisfies NodeConfig
