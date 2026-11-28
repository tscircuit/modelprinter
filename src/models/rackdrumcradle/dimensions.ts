import {
  type RackDrumCradleModelPropsInput,
  rackDrumCradleModelPropsSchema,
} from "./schema"

export function getRackDrumCradleDimensions(
  input: RackDrumCradleModelPropsInput = {},
) {
  const p = rackDrumCradleModelPropsSchema.parse(input)
  return {
    ...p,
    clearBetweenSaddles: p.span - 2 * p.saddleLength,
  }
}
