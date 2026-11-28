import {
  type SerratedLocatorBlockModelPropsInput,
  serratedLocatorBlockModelPropsSchema,
} from "./schema"

export function getSerratedLocatorBlockDimensions(
  input: SerratedLocatorBlockModelPropsInput = {},
) {
  const p = serratedLocatorBlockModelPropsSchema.parse(input)
  return {
    ...p,
    lowerDeckHeight: p.height - p.stepHeight,
  }
}
