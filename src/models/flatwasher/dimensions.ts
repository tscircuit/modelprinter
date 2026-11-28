import {
  type FlatWasherModelPropsInput,
  flatWasherModelPropsSchema,
} from "./schema"

export function getFlatWasherDimensions(input: FlatWasherModelPropsInput = {}) {
  const p = flatWasherModelPropsSchema.parse(input)
  return {
    ...p,
    radialBearingWall: (p.outerDiameter - p.innerDiameter) / 2,
  }
}
