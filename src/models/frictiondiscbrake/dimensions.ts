import {
  type FrictionDiscBrakeModelPropsInput,
  frictionDiscBrakeModelPropsSchema,
} from "./schema"

export function getFrictionDiscBrakeDimensions(
  input: FrictionDiscBrakeModelPropsInput = {},
) {
  const p = frictionDiscBrakeModelPropsSchema.parse(input)
  return {
    ...p,
    brakingTrackRadialWidth:
      (p.discDiameter - p.rotorBoltPcd - p.holeDiameter) / 2,
  }
}
