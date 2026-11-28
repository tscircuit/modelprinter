import {
  type RectDuctElbowModelPropsInput,
  rectDuctElbowModelPropsSchema,
} from "./schema"

export function getRectDuctElbowDimensions(
  input: RectDuctElbowModelPropsInput = {},
) {
  const p = rectDuctElbowModelPropsSchema.parse(input)
  return {
    ...p,
    throatInnerRadius: p.centerRadius - p.width / 2,
  }
}
