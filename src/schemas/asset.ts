import { z } from "zod"

export const AssetTypeSchema = z.enum(["image", "video", "audio", "file"])
export type AssetType = z.infer<typeof AssetTypeSchema>

export const AssetRefSchema = z.object({
  assetId:      z.string().optional(),
  type:         AssetTypeSchema,
  mimeType:     z.string(),
  url:          z.string().min(1),
  filename:     z.string().optional(),
  width:        z.number().int().positive().optional(),
  height:       z.number().int().positive().optional(),
  durationSecs: z.number().positive().optional(),
  sizeBytes:    z.number().int().positive().optional(),
})

export type AssetRef = z.infer<typeof AssetRefSchema>

// Accepts a full AssetRef object OR a bare URL string (coerces string → AssetRef).
// Used in node inputSchemas so plain URL strings don't cause validation failures at runtime.
const EXT_TYPE: Record<string, AssetType> = {
  mp4: "video", webm: "video", mov: "video", avi: "video",
  jpg: "image", jpeg: "image", png: "image", gif: "image", webp: "image",
  mp3: "audio", wav: "audio", aac: "audio", ogg: "audio",
}
const EXT_MIME: Record<string, string> = {
  mp4: "video/mp4",  webm: "video/webm",  mov: "video/quicktime",
  jpg: "image/jpeg", jpeg: "image/jpeg",  png: "image/png",
  gif: "image/gif",  webp: "image/webp",
  mp3: "audio/mpeg", wav: "audio/wav",    aac: "audio/aac",   ogg: "audio/ogg",
}

export const AssetRefInputSchema: z.ZodType<AssetRef> = z.preprocess((val) => {
  if (typeof val !== "string") return val
  const ext = (val.split("?")[0] ?? val).split(".").pop()?.toLowerCase() ?? ""
  return {
    url:      val,
    type:     EXT_TYPE[ext] ?? "file",
    mimeType: EXT_MIME[ext] ?? "application/octet-stream",
  }
}, AssetRefSchema) as z.ZodType<AssetRef>
