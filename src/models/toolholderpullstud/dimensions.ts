import {
  type ToolholderPullStudModelPropsInput,
  toolholderPullStudModelPropsSchema,
} from "./schema"

export function getToolholderPullStudDimensions(
  input: ToolholderPullStudModelPropsInput = {},
) {
  const p = toolholderPullStudModelPropsSchema.parse(input)
  return {
    ...p,
    projectingLength: p.length - p.threadLength,
  }
}
