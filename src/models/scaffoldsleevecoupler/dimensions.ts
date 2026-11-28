import {
  type ScaffoldSleeveCouplerModelPropsInput,
  scaffoldSleeveCouplerModelPropsSchema,
} from "./schema"

export function getScaffoldSleeveCouplerDimensions(
  input: ScaffoldSleeveCouplerModelPropsInput = {},
) {
  const p = scaffoldSleeveCouplerModelPropsSchema.parse(input)
  return {
    ...p,
    outerDiameter: p.innerDiameter + 2 * p.wallThickness,
  }
}
