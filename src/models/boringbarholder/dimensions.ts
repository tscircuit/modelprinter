import {
  type BoringBarHolderModelPropsInput,
  boringBarHolderModelPropsSchema,
} from "./schema"

export function getBoringBarHolderDimensions(
  input: BoringBarHolderModelPropsInput = {},
) {
  const p = boringBarHolderModelPropsSchema.parse(input)
  return {
    ...p,
    upperCapLigament: p.height - p.boreZ - p.boreDiameter / 2,
  }
}
