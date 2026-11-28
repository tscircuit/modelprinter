import {
  type FixtureLocatingKeyModelPropsInput,
  fixtureLocatingKeyModelPropsSchema,
} from "./schema"

export function getFixtureLocatingKeyDimensions(
  input: FixtureLocatingKeyModelPropsInput = {},
) {
  const p = fixtureLocatingKeyModelPropsSchema.parse(input)
  return {
    ...p,
    lowerTenonHeight: p.height - p.stepHeight,
  }
}
