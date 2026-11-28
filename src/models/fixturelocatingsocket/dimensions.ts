import {
  type FixtureLocatingSocketModelPropsInput,
  fixtureLocatingSocketModelPropsSchema,
} from "./schema"

export function getFixtureLocatingSocketDimensions(
  input: FixtureLocatingSocketModelPropsInput = {},
) {
  const p = fixtureLocatingSocketModelPropsSchema.parse(input)
  return {
    ...p,
    bottomFloorThickness: p.height - p.socketDepth,
  }
}
