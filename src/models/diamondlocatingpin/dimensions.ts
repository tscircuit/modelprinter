import {
  type DiamondLocatingPinModelPropsInput,
  diamondLocatingPinModelPropsSchema,
} from "./schema"

export function getDiamondLocatingPinDimensions(
  input: DiamondLocatingPinModelPropsInput = {},
) {
  const p = diamondLocatingPinModelPropsSchema.parse(input)
  return {
    ...p,
    collarHeight: p.overallHeight - p.shankLength - p.tipLength,
  }
}
