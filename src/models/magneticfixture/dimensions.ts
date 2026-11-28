import {
  type MagneticFixtureModelPropsInput,
  magneticFixtureModelPropsSchema,
} from "./schema"

export function getMagneticFixtureDimensions(
  input: MagneticFixtureModelPropsInput = {},
) {
  const p = magneticFixtureModelPropsSchema.parse(input)
  return {
    ...p,
    polePitch: p.poleWidth + p.poleGap,
  }
}
