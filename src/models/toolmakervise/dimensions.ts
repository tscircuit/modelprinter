import {
  type ToolmakerViseModelPropsInput,
  toolmakerViseModelPropsSchema,
} from "./schema"

export function getToolmakerViseDimensions(
  input: ToolmakerViseModelPropsInput = {},
) {
  const p = toolmakerViseModelPropsSchema.parse(input)
  return {
    ...p,
    baseRailThickness: p.height - p.jawHeight,
  }
}
