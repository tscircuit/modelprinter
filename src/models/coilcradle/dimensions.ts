import {
  type CoilCradleModelPropsInput,
  coilCradleModelPropsSchema,
} from "./schema"

export function getCoilCradleDimensions(input: CoilCradleModelPropsInput = {}) {
  const p = coilCradleModelPropsSchema.parse(input)
  return {
    ...p,
    wedgeRiseAboveRail: p.height - p.railHeight,
  }
}
