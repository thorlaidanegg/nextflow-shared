import { z } from "zod"
import { AssetRefSchema } from "../schemas/asset"
import type { NodeConfig } from "../contracts/node"

export const cropImageNodeConfig = {
  type:          "crop_image" as const,
  version:       1,
  category:      "utility",
  label:         "Crop Image",
  description:   "Crop a region from an image using pixel coordinates.",
  capabilities:  ["image-input", "image-output"],
  inputStrategy: "all",

  inputSchema: z.object({
    image:  AssetRefSchema,
    x:      z.preprocess((v) => { const n = Number(v); return Number.isFinite(n) ? n : 0   }, z.number().int().min(0)).default(0),
    y:      z.preprocess((v) => { const n = Number(v); return Number.isFinite(n) ? n : 0   }, z.number().int().min(0)).default(0),
    width:  z.preprocess((v) => { const n = Number(v); return Number.isFinite(n) ? n : 512 }, z.number().int().min(1)).default(512),
    height: z.preprocess((v) => { const n = Number(v); return Number.isFinite(n) ? n : 512 }, z.number().int().min(1)).default(512),
  }),

  outputSchema: z.object({ image: AssetRefSchema }),

  io: {
    inputs: [
      { id: "image",  label: "Image",  dataType: "asset:image", required: true  },
      { id: "x",      label: "X",      dataType: "number",      required: false },
      { id: "y",      label: "Y",      dataType: "number",      required: false },
      { id: "width",  label: "Width",  dataType: "number",      required: false },
      { id: "height", label: "Height", dataType: "number",      required: false },
    ],
    outputs: [{ id: "image", label: "Image", dataType: "asset:image" }],
  },

  costModel: { type: "fixed" as const, credits: 1 },
  providers: [{ id: "transloadit-crop", timeout: 30_000, retries: 2 }],

  ui: {
    fields: [
      { key: "x",      label: "X",      type: "number" as const, required: false, defaultValue: 0,   min: 0 },
      { key: "y",      label: "Y",      type: "number" as const, required: false, defaultValue: 0,   min: 0 },
      { key: "width",  label: "Width",  type: "number" as const, required: false, defaultValue: 512, min: 1 },
      { key: "height", label: "Height", type: "number" as const, required: false, defaultValue: 512, min: 1 },
    ],
  },
} satisfies NodeConfig
