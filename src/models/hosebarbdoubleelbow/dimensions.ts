import {
  type HoseBarbDoubleElbowModelPropsInput,
  hoseBarbDoubleElbowModelPropsSchema,
} from "./schema"

export function getHoseBarbDoubleElbowDimensions(
  input: HoseBarbDoubleElbowModelPropsInput = {},
) {
  const p = hoseBarbDoubleElbowModelPropsSchema.parse(input)
  return {
    ...p,
    barbCoreWall: (p.hoseInnerDiameter - p.throughBoreDiameter) / 2,
  }
}
