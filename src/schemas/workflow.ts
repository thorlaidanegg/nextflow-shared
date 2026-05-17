import { z } from "zod"

export const NodeTypeSchema = z.enum([
  "text",
  "upload_image",
  "upload_video",
  "openrouter_llm",
  "gpt_image_2",
  "kling_v3",
  "crop_image",
  "extract_frame",
  "merge_video",
  "merge_av",
  "extract_audio",
  "workflow_request",
  "workflow_response",
  "sticky_note",
])

export type NodeType = z.infer<typeof NodeTypeSchema>

export const WorkflowNodeSchema = z.object({
  id:       z.string(),
  type:     NodeTypeSchema,
  data:     z.record(z.string(), z.unknown()),
  position: z.object({ x: z.number(), y: z.number() }).optional(),
})

export const WorkflowEdgeSchema = z.object({
  id:           z.string(),
  source:       z.string(),
  sourceHandle: z.string(),
  target:       z.string(),
  targetHandle: z.string(),
})

export type WorkflowNode = z.infer<typeof WorkflowNodeSchema>
export type WorkflowEdge = z.infer<typeof WorkflowEdgeSchema>
