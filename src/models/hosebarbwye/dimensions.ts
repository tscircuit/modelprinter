import {
  type HoseBarbWyeModelPropsInput,
  hoseBarbWyeModelPropsSchema,
} from "./schema"

export function getHoseBarbWyeDimensions(
  input: HoseBarbWyeModelPropsInput = {},
) {
  const p = hoseBarbWyeModelPropsSchema.parse(input)
  return {
    ...p,
    barbCoreWall: (p.hoseInnerDiameter - p.throughBoreDiameter) / 2,
  }
}
