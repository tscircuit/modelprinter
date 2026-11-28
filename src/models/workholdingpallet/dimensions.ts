import {
  type WorkholdingPalletModelPropsInput,
  workholdingPalletModelPropsSchema,
} from "./schema"

export function getWorkholdingPalletDimensions(
  input: WorkholdingPalletModelPropsInput = {},
) {
  const p = workholdingPalletModelPropsSchema.parse(input)
  return {
    ...p,
    remainingTopWeb: p.thickness - p.seatDepth,
  }
}
