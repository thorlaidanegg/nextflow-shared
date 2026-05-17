import { z } from "zod"
import { AssetRefSchema } from "../schemas/asset"
import type { NodeConfig } from "../contracts/node"

export const gptImage2NodeConfig = {
  type:          "gpt_image_2" as const,
  version:       1,
  category:      "image",
  label:         "GPT-Image-2",
  description:   "Generate or edit images using OpenAI GPT-Image-2.",
  capabilities:  ["text-input", "image-input", "image-output", "webhook-wait"],
  inputStrategy: "all",

  inputSchema: z.object({
    mode:          z.enum(["text", "image"]).optional(),
    prompt:        z.string().min(1).max(4_000),
    image_in:      AssetRefSchema.optional(),
    n:             z.union([z.string(), z.number().int()]).optional(),
    size:          z.enum(["1024x1024", "1024x1536", "1536x1024", "auto"]).optional(),
    quality:       z.enum(["low", "medium", "high", "auto"]).optional(),
    background:    z.enum(["transparent", "opaque", "auto"]).optional(),
    output_format: z.enum(["png", "jpeg", "webp"]).optional(),
  }),

  outputSchema: z.object({ image: AssetRefSchema }),

  io: {
    inputs: [
      { id: "prompt",        label: "Prompt",        dataType: "text",        required: true  },
      { id: "image_in",      label: "Input Image",   dataType: "asset:image", required: false },
      { id: "n",             label: "Count",         dataType: "number",      required: false },
      { id: "size",          label: "Size",          dataType: "text",        required: false },
      { id: "quality",       label: "Quality",       dataType: "text",        required: false },
      { id: "background",    label: "Background",    dataType: "text",        required: false },
      { id: "output_format", label: "Output Format", dataType: "text",        required: false },
    ],
    outputs: [{ id: "image", label: "Image", dataType: "asset:image" }],
  },

  costModel: { type: "fixed" as const, credits: 20 },
  providers: [
    { id: "gpt-image-2-stub",  timeout: 60_000, retries: 1 },
    { id: "stability-ai-stub", timeout: 90_000, retries: 0 },
  ],
  limits: { maxTextLength: 4_000 },

  ui: {
    fields: [
      { key: "mode",    label: "Mode",    type: "select" as const, required: false, defaultValue: "text",
        options: [{ value: "text", label: "Text to Image" }, { value: "image", label: "Image to Image" }] },
      { key: "prompt",  label: "Prompt",  type: "textarea" as const, required: true, placeholder: "A photorealistic image of…" },
      { key: "size",    label: "Size",    type: "select" as const, required: false, defaultValue: "auto",
        options: [
          { value: "auto",      label: "Auto"                     },
          { value: "1024x1024", label: "1024 × 1024 (Square)"    },
          { value: "1024x1536", label: "1024 × 1536 (Portrait)"  },
          { value: "1536x1024", label: "1536 × 1024 (Landscape)" },
        ] },
      { key: "quality", label: "Quality", type: "select" as const, required: false, defaultValue: "high",
        options: [
          { value: "high", label: "High" }, { value: "medium", label: "Medium" },
          { value: "low",  label: "Low"  }, { value: "auto",   label: "Auto"   },
        ] },
      { key: "background",    label: "Background",    type: "select" as const, required: false, advanced: true, defaultValue: "auto",
        options: [{ value: "auto", label: "Auto" }, { value: "opaque", label: "Opaque" }, { value: "transparent", label: "Transparent" }] },
      { key: "output_format", label: "Output Format", type: "select" as const, required: false, advanced: true, defaultValue: "png",
        options: [{ value: "png", label: "PNG" }, { value: "jpeg", label: "JPEG" }, { value: "webp", label: "WebP" }] },
      { key: "n", label: "Count", type: "number" as const, required: false, defaultValue: 1, min: 1, max: 4 },
    ],
  },
} satisfies NodeConfig
