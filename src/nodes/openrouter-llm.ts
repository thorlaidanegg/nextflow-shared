import { z } from "zod"
import { AssetRefSchema } from "../schemas/asset"
import type { NodeConfig } from "../contracts/node"

export const openrouterLlmNodeConfig = {
  type:          "openrouter_llm" as const,
  version:       1,
  category:      "llm",
  label:         "OpenRouter LLM",
  description:   "Generate text using any model available on OpenRouter.",
  capabilities:  ["text-input", "text-output", "image-input"],
  inputStrategy: "all",

  inputSchema: z.object({
    user_message:       z.string().min(1).max(10_000),
    system_prompt:      z.string().max(2_000).optional(),
    model:              z.string().optional(),
    images:             z.array(AssetRefSchema).max(4).optional(),
    temperature:        z.number().min(0).max(2).optional(),
    max_tokens:         z.number().int().positive().optional(),
    reasoning:          z.boolean().optional(),
    top_p:              z.number().min(0).max(1).optional(),
    top_k:              z.number().int().min(0).max(100).optional(),
    frequency_penalty:  z.number().min(-2).max(2).optional(),
    presence_penalty:   z.number().min(-2).max(2).optional(),
    repetition_penalty: z.number().min(0).max(2).optional(),
    min_p:              z.number().min(0).max(1).optional(),
    top_a:              z.number().min(0).max(1).optional(),
    seed:               z.number().int().optional(),
    stop_sequences:     z.string().optional(),
    json_mode:          z.boolean().optional(),
  }),

  outputSchema: z.object({ text: z.string() }),

  io: {
    inputs: [
      { id: "user_message",       label: "User Message",       dataType: "text",          required: true  },
      { id: "system_prompt",      label: "System Prompt",      dataType: "text",          required: false },
      { id: "images",             label: "Images",             dataType: "asset:image[]", required: false, multiple: true },
      { id: "temperature",        label: "Temperature",        dataType: "number",        required: false },
      { id: "max_tokens",         label: "Max Tokens",         dataType: "number",        required: false },
      { id: "reasoning",          label: "Reasoning",          dataType: "boolean",       required: false },
      { id: "top_p",              label: "Top P",              dataType: "number",        required: false },
      { id: "top_k",              label: "Top K",              dataType: "number",        required: false },
      { id: "frequency_penalty",  label: "Frequency Penalty",  dataType: "number",        required: false },
      { id: "presence_penalty",   label: "Presence Penalty",   dataType: "number",        required: false },
      { id: "repetition_penalty", label: "Repetition Penalty", dataType: "number",        required: false },
      { id: "min_p",              label: "Min P",              dataType: "number",        required: false },
      { id: "top_a",              label: "Top A",              dataType: "number",        required: false },
      { id: "seed",               label: "Seed",               dataType: "number",        required: false },
      { id: "stop_sequences",     label: "Stop Sequences",     dataType: "text",          required: false },
      { id: "json_mode",          label: "JSON Mode",          dataType: "boolean",       required: false },
    ],
    outputs: [{ id: "text", label: "Text", dataType: "text" }],
  },

  costModel: { type: "per_token" as const, inputRate: 0.5, outputRate: 1.0, baseCredits: 1, estimatedOutputTokens: 500 },
  providers: [
    { id: "openrouter",      timeout: 60_000, retries: 2 },
    { id: "openrouter-stub", timeout: 30_000, retries: 0 },
  ],
  limits: { maxTextLength: 10_000, maxImages: 4 },

  ui: {
    fields: [
      { key: "user_message",  label: "User Message",  type: "textarea" as const, required: true,  placeholder: "Enter your prompt…" },
      { key: "system_prompt", label: "System Prompt", type: "textarea" as const, required: false, advanced: true, placeholder: "You are a helpful assistant…" },
      {
        key: "model", label: "Model", type: "select" as const, required: false, advanced: true,
        defaultValue: "anthropic/claude-sonnet-4-6",
        options: [
          { value: "anthropic/claude-sonnet-4-6",       label: "Claude Sonnet 4.6" },
          { value: "anthropic/claude-opus-4-7",         label: "Claude Opus 4.7"   },
          { value: "anthropic/claude-haiku-4-5",        label: "Claude Haiku 4.5"  },
          { value: "openai/gpt-4o",                     label: "GPT-4o"            },
          { value: "openai/gpt-4o-mini",                label: "GPT-4o Mini"       },
          { value: "openai/gpt-4.1",                    label: "GPT-4.1"           },
          { value: "google/gemini-2.0-flash-001",       label: "Gemini 2.0 Flash"  },
          { value: "meta-llama/llama-3.3-70b-instruct", label: "Llama 3.3 70B"     },
        ],
      },
    ],
  },
} satisfies NodeConfig
