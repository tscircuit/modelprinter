import {
  type ToolpostRiserModelPropsInput,
  toolpostRiserModelPropsSchema,
} from "./schema"

export function getToolpostRiserDimensions(
  input: ToolpostRiserModelPropsInput = {},
) {
  const p = toolpostRiserModelPropsSchema.parse(input)
  return {
    ...p,
    totalBossCrownHeight: p.height + p.registerHeight,
  }
}
