import {
  type WireThimbleModelPropsInput,
  wireThimbleModelPropsSchema,
} from "./schema"

export function getWireThimbleDimensions(
  input: WireThimbleModelPropsInput = {},
) {
  const p = wireThimbleModelPropsSchema.parse(input)
  return {
    ...p,
    innerEyeSpan: 2 * p.crownRadius,
  }
}
