import { z } from "zod"
import { positiveGearLengthSchema as positive } from "../../gear-parameter-schemas"
import { validateGearboxTorqueArmProps } from "./validate"

const shape = {
  boreDiameter: positive.default(60),
  hubOuterDiameter: positive.default(90),
  hubLength: positive.default(40),
  keywayWidth: positive.default(18),
  keywayDepth: positive.default(6),
  armOverallLength: positive.default(250),
  armWidth: positive.default(50),
  armThickness: positive.default(12),
  anchorEyeDiameter: positive.default(20),
  eyeCenterDistance: positive.default(250),
}

export const gearboxTorqueArmModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validateGearboxTorqueArmProps)

export const gearboxTorqueArmModelDefinitionSchema = z
  .object({ fn: z.literal("gearboxtorquearm"), ...shape })
  .strict()
  .superRefine(validateGearboxTorqueArmProps)

export type GearboxTorqueArmModelPropsInput = z.input<
  typeof gearboxTorqueArmModelPropsSchema
>
export type GearboxTorqueArmModelProps = z.output<
  typeof gearboxTorqueArmModelPropsSchema
>
export type GearboxTorqueArmModelDefinition = z.output<
  typeof gearboxTorqueArmModelDefinitionSchema
>
