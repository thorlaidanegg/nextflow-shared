import type { NodeType } from "./schemas/workflow"
import type { HandleDataType } from "./contracts/node"
import { nodeRegistry } from "./nodes"

export function getNodeCreditCost(type: NodeType): number {
  const { costModel } = nodeRegistry[type]
  switch (costModel.type) {
    case "fixed":
      return costModel.credits
    case "per_token": {
      const tokenCost = Math.ceil(
        (100 * costModel.inputRate + costModel.estimatedOutputTokens * costModel.outputRate) / 1000
      )
      return costModel.baseCredits + Math.max(0, tokenCost)
    }
    case "per_second":
      return costModel.baseCredits + Math.max(0, Math.ceil(
        costModel.defaultDurationSecs * costModel.creditsPerSecond
      ))
  }
}

export function estimateGraphCost(nodeTypes: NodeType[]): number {
  return nodeTypes.reduce((sum, t) => sum + getNodeCreditCost(t), 0)
}

export function handleColor(dataType: HandleDataType): string {
  if (dataType === "asset:image" || dataType === "asset:image[]") return "#3b82f6"
  if (dataType === "asset:video" || dataType === "asset:video[]") return "#8b5cf6"
  if (dataType === "asset:audio") return "#10b981"
  if (dataType === "text")    return "#6b7280"
  if (dataType === "number")  return "#f59e0b"
  if (dataType === "boolean") return "#ec4899"
  return "#6b7280"
}
