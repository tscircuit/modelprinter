import {
  type HoseBarbElbowModelPropsInput,
  hoseBarbElbowModelPropsSchema,
} from "./schema"

export function getHoseBarbElbowDimensions(
  input: HoseBarbElbowModelPropsInput = {},
) {
  const p = hoseBarbElbowModelPropsSchema.parse(input)
  return {
    ...p,
    innerBendClearanceRadius: p.bendCenterRadius - p.throughBoreDiameter / 2,
  }
}
