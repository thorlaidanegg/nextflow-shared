import type { z } from "zod"
import type { NodeType } from "../schemas/workflow"

export type NodeCategory = "llm" | "image" | "video" | "audio" | "utility" | "input" | "io"

export type NodeCapability =
  | "text-input"
  | "text-output"
  | "image-input"
  | "image-output"
  | "video-input"
  | "video-output"
  | "audio-input"
  | "audio-output"
  | "multi-input"
  | "streaming"
  | "webhook-wait"

export type InputResolverStrategy = "all" | "any" | "ordered"

export type HandleDataType =
  | "text"
  | "number"
  | "boolean"
  | "asset:image"
  | "asset:video"
  | "asset:audio"
  | "asset:image[]"
  | "asset:video[]"
  | "any"

export interface NodeIOPort {
  id:        string
  label:     string
  dataType:  HandleDataType
  required?: boolean
  multiple?: boolean
}

export interface NodeIOContract {
  inputs:  NodeIOPort[]
  outputs: NodeIOPort[]
}

export type UIFieldType =
  | "text"
  | "textarea"
  | "number"
  | "select"
  | "boolean"
  | "slider"
  | "image-upload"
  | "video-upload"

export interface UIFieldOption {
  value: string
  label: string
}

export interface UIField {
  key:           string
  label:         string
  type:          UIFieldType
  required?:     boolean
  advanced?:     boolean
  defaultValue?: unknown
  placeholder?:  string
  options?:      UIFieldOption[]
  min?:          number
  max?:          number
  step?:         number
}

export interface NodeUIConfig {
  fields: UIField[]
}

export interface NodeLimits {
  maxFileSizeMb?:    number
  maxDurationSecs?:  number
  maxImages?:        number
  maxTextLength?:    number
  maxVideoWidthPx?:  number
  maxVideoHeightPx?: number
  maxAudioSecs?:     number
}

export type CostModel =
  | { readonly type: "fixed"; readonly credits: number }
  | {
      readonly type:                  "per_token"
      readonly inputRate:             number
      readonly outputRate:            number
      readonly baseCredits:           number
      readonly estimatedOutputTokens: number
    }
  | {
      readonly type:                "per_second"
      readonly creditsPerSecond:    number
      readonly baseCredits:         number
      readonly defaultDurationSecs: number
    }

export interface NodeDefinition<
  TInput  extends z.ZodTypeAny = z.ZodTypeAny,
  TOutput extends z.ZodTypeAny = z.ZodTypeAny,
> {
  readonly type:          NodeType
  readonly version:       number
  readonly category:      NodeCategory
  readonly label:         string
  readonly description:   string
  readonly capabilities:  NodeCapability[]
  readonly io:            NodeIOContract
  readonly inputSchema:   TInput
  readonly outputSchema:  TOutput
  readonly inputStrategy: InputResolverStrategy
}

export interface NodeConfig<
  TInput  extends z.ZodTypeAny = z.ZodTypeAny,
  TOutput extends z.ZodTypeAny = z.ZodTypeAny,
> extends NodeDefinition<TInput, TOutput> {
  readonly costModel: CostModel
  readonly providers:  ReadonlyArray<{
    readonly id:      string
    readonly timeout: number
    readonly retries: number
  }>
  readonly limits?: NodeLimits
  readonly ui:      NodeUIConfig
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type NodeRegistry = Record<NodeType, NodeConfig<any, any>>
