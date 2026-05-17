import { z } from "zod"
import { AssetRefInputSchema, AssetRefSchema } from "../schemas/asset"
import type { NodeConfig } from "../contracts/node"

export const uploadImageNodeConfig = {
  type:          "upload_image" as const,
  version:       1,
  category:      "input",
  label:         "Upload Image",
  description:   "Upload an image asset to use as input for downstream nodes.",
  capabilities:  ["image-output"],
  inputStrategy: "all",
  inputSchema:   z.object({ image: AssetRefSchema.optional() }),
  outputSchema:  z.object({ image: AssetRefInputSchema }),
  io: {
    inputs:  [],
    outputs: [{ id: "image", label: "Image", dataType: "asset:image" }],
  },
  costModel: { type: "fixed" as const, credits: 0 },
  providers: [],
  limits: { maxFileSizeMb: 50 },
  ui: {
    fields: [
      { key: "image", label: "Image", type: "image-upload" as const, required: true },
    ],
  },
} satisfies NodeConfig
