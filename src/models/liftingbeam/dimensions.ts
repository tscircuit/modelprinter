import {
  type LiftingBeamModelPropsInput,
  liftingBeamModelPropsSchema,
} from "./schema"

export function getLiftingBeamDimensions(
  input: LiftingBeamModelPropsInput = {},
) {
  const p = liftingBeamModelPropsSchema.parse(input)
  return {
    ...p,
    overallEnvelopeHeight: p.beamHeight + 2 * p.lugHeight,
  }
}
