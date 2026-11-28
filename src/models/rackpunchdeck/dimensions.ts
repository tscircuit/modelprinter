import {
  type RackPunchDeckModelPropsInput,
  rackPunchDeckModelPropsSchema,
} from "./schema"

export function getRackPunchDeckDimensions(
  input: RackPunchDeckModelPropsInput = {},
) {
  const p = rackPunchDeckModelPropsSchema.parse(input)
  return {
    ...p,
    ligamentBetweenHolesX: p.holePitchX - p.punchHoleDiameter,
  }
}
