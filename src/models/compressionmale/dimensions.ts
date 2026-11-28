import {
  type CompressionMaleModelPropsInput,
  compressionMaleModelPropsSchema,
} from "./schema"

export function getCompressionMaleDimensions(
  input: CompressionMaleModelPropsInput = {},
) {
  const p = compressionMaleModelPropsSchema.parse(input)
  return {
    ...p,
    nutWallAtFlats: (p.nutAcrossFlats - p.nutThreadDiameter) / 2,
  }
}
