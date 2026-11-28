import {
  type HoseBarbAdapterModelPropsInput,
  hoseBarbAdapterModelPropsSchema,
} from "./schema"

export function getHoseBarbAdapterDimensions(
  input: HoseBarbAdapterModelPropsInput = {},
) {
  const p = hoseBarbAdapterModelPropsSchema.parse(input)
  return {
    ...p,
    barbCoreWall: (p.hoseInnerDiameter - p.throughBoreDiameter) / 2,
  }
}
