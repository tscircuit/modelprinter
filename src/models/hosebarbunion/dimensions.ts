import {
  type HoseBarbUnionModelPropsInput,
  hoseBarbUnionModelPropsSchema,
} from "./schema"

export function getHoseBarbUnionDimensions(
  input: HoseBarbUnionModelPropsInput = {},
) {
  const p = hoseBarbUnionModelPropsSchema.parse(input)
  return {
    ...p,
    centerStopShoulder: (p.centerCollarOuterDiameter - p.barbOuterDiameter) / 2,
  }
}
