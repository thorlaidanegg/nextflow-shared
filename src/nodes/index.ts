import type { NodeRegistry } from "../contracts/node"
import { textNodeConfig }             from "./text"
import { uploadImageNodeConfig }      from "./upload-image"
import { uploadVideoNodeConfig }      from "./upload-video"
import { openrouterLlmNodeConfig }    from "./openrouter-llm"
import { gptImage2NodeConfig }        from "./gpt-image-2"
import { klingV3NodeConfig }          from "./kling-v3"
import { cropImageNodeConfig }        from "./crop-image"
import { extractFrameNodeConfig }     from "./extract-frame"
import { mergeVideoNodeConfig }       from "./merge-video"
import { mergeAvNodeConfig }          from "./merge-av"
import { extractAudioNodeConfig }     from "./extract-audio"
import { workflowRequestNodeConfig }  from "./workflow-request"
import { workflowResponseNodeConfig } from "./workflow-response"
import { stickyNoteNodeConfig }       from "./sticky-note"

export const nodeRegistry = {
  text:              textNodeConfig,
  upload_image:      uploadImageNodeConfig,
  upload_video:      uploadVideoNodeConfig,
  openrouter_llm:    openrouterLlmNodeConfig,
  gpt_image_2:       gptImage2NodeConfig,
  kling_v3:          klingV3NodeConfig,
  crop_image:        cropImageNodeConfig,
  extract_frame:     extractFrameNodeConfig,
  merge_video:       mergeVideoNodeConfig,
  merge_av:          mergeAvNodeConfig,
  extract_audio:     extractAudioNodeConfig,
  workflow_request:  workflowRequestNodeConfig,
  workflow_response: workflowResponseNodeConfig,
  sticky_note:       stickyNoteNodeConfig,
} satisfies NodeRegistry
