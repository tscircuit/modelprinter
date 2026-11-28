import {
  type ToolholderWedgeModelPropsInput,
  toolholderWedgeModelPropsSchema,
} from "./schema"

export function getToolholderWedgeDimensions(
  input: ToolholderWedgeModelPropsInput = {},
) {
  const p = toolholderWedgeModelPropsSchema.parse(input)
  return {
    ...p,
    taperStepWidth: p.width - p.tipThickness,
  }
}
