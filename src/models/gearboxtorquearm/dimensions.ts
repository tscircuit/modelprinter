import {
  type GearboxTorqueArmModelPropsInput,
  gearboxTorqueArmModelPropsSchema,
} from "./schema"

export function getGearboxTorqueArmDimensions(
  input: GearboxTorqueArmModelPropsInput = {},
) {
  const p = gearboxTorqueArmModelPropsSchema.parse(input)
  return {
    ...p,
    minimumKeywayRootWall:
      (p.hubOuterDiameter - p.boreDiameter) / 2 - p.keywayDepth,
  }
}
