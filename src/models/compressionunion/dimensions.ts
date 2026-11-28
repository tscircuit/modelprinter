import {
  type CompressionUnionModelPropsInput,
  compressionUnionModelPropsSchema,
} from "./schema"

export function getCompressionUnionDimensions(
  input: CompressionUnionModelPropsInput = {},
) {
  const p = compressionUnionModelPropsSchema.parse(input)
  return {
    ...p,
    tubeStopShoulderWidth: (p.tubeOuterDiameter - p.throughBoreDiameter) / 2,
  }
}
