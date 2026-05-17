import { z } from "zod"
import { AssetRefSchema } from "../schemas/asset"
import type { NodeConfig } from "../contracts/node"

export const klingV3NodeConfig = {
  type:          "kling_v3" as const,
  version:       1,
  category:      "video",
  label:         "Kling v3",
  description:   "Generate video from text or image prompts using Kling v3.",
  capabilities:  ["text-input", "image-input", "video-output", "webhook-wait"],
  inputStrategy: "all",

  inputSchema: z.object({
    mode:            z.enum(["text", "image"]).optional(),
    prompt:          z.string().min(1).max(2_500),
    negative_prompt: z.string().max(2_500).optional(),
    duration:        z.enum(["5", "10"]).optional(),
    generate_audio:  z.boolean().optional(),
    cfg_scale:       z.number().min(0).max(1).optional(),
    aspect_ratio:    z.enum(["16:9", "9:16", "1:1", "4:3", "3:4"]).optional(),
    start_frame:     AssetRefSchema.optional(),
    end_frame:       AssetRefSchema.optional(),
    elements:        z.array(z.object({ id: z.string(), type: z.string() })).optional(),
  }).catchall(z.unknown()),

  outputSchema: z.object({ video: AssetRefSchema }),

  io: {
    inputs: [
      { id: "prompt",          label: "Prompt",          dataType: "text",        required: true  },
      { id: "negative_prompt", label: "Negative Prompt", dataType: "text",        required: false },
      { id: "duration",        label: "Duration",        dataType: "text",        required: false },
      { id: "generate_audio",  label: "Generate Audio",  dataType: "boolean",     required: false },
      { id: "aspect_ratio",    label: "Aspect Ratio",    dataType: "text",        required: false },
      { id: "start_frame",     label: "Start Frame",     dataType: "asset:image", required: false },
      { id: "end_frame",       label: "End Frame",       dataType: "asset:image", required: false },
      { id: "cfg_scale",       label: "CFG Scale",       dataType: "number",      required: false },
    ],
    outputs: [{ id: "video", label: "Video", dataType: "asset:video" }],
  },

  costModel: { type: "per_second" as const, creditsPerSecond: 8, baseCredits: 0, defaultDurationSecs: 5 },
  providers: [
    { id: "kling-v3-stub",    timeout: 120_000, retries: 1 },
    { id: "runway-gen3-stub", timeout: 180_000, retries: 0 },
  ],
  limits: { maxTextLength: 2_500 },

  ui: {
    fields: [
      { key: "mode",    label: "Mode",    type: "select" as const, required: false, defaultValue: "text",
        options: [{ value: "text", label: "Text to Video" }, { value: "image", label: "Image to Video" }] },
      { key: "prompt",          label: "Prompt",          type: "textarea" as const, required: true,  placeholder: "A cinematic shot of…" },
      { key: "negative_prompt", label: "Negative Prompt", type: "textarea" as const, required: false, placeholder: "Blurry, low quality…" },
      { key: "duration",    label: "Duration",     type: "select" as const, required: false, defaultValue: "5",
        options: [{ value: "5", label: "5 seconds" }, { value: "10", label: "10 seconds" }] },
      { key: "aspect_ratio", label: "Aspect Ratio", type: "select" as const, required: false, defaultValue: "16:9",
        options: [
          { value: "16:9", label: "16:9 (Landscape)" },
          { value: "9:16", label: "9:16 (Portrait)"  },
          { value: "1:1",  label: "1:1 (Square)"     },
          { value: "4:3",  label: "4:3"              },
          { value: "3:4",  label: "3:4"              },
        ] },
      { key: "cfg_scale", label: "CFG Scale", type: "slider" as const, required: false, advanced: true, defaultValue: 0.5, min: 0, max: 1 },
    ],
  },
} satisfies NodeConfig
