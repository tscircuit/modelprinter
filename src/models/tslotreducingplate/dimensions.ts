import {
  type TSlotReducingPlateModelPropsInput,
  tSlotReducingPlateModelPropsSchema,
} from "./schema"

export function getTSlotReducingPlateDimensions(
  input: TSlotReducingPlateModelPropsInput = {},
) {
  const p = tSlotReducingPlateModelPropsSchema.parse(input)
  return {
    ...p,
    reducedWebThickness: p.thickness - p.stepDepth,
  }
}
