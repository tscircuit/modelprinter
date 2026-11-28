import { z } from "zod"
import { positiveGearLengthSchema as positive } from "../../gear-parameter-schemas"
import { validateRollerSprocketProps } from "./validate"

const shape = {
  teeth: z.number().int().min(6).max(120).default(16),
  chainPitch: positive.default(12.7),
  boreDiameter: positive.default(15),
  toothWorkingWidth: positive.default(7.2),
  toothProfile: z
    .enum(["rollerpocket", "iso606", "ansi"])
    .default("rollerpocket"),
  rollerDiameter: positive.default(7.92),
  tipOuterDiameter: positive.default(71.4),
  rootDiameter: positive.default(57.2),
  strands: z.number().int().min(1).max(4).default(1),
  mountStyle: z.enum(["keyway", "plain", "taperlock"]).default("keyway"),
  keywayWidth: positive.default(5),
}

export const rollerSprocketModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validateRollerSprocketProps)

export const rollerSprocketModelDefinitionSchema = z
  .object({ fn: z.literal("rollersprocket"), ...shape })
  .strict()
  .superRefine(validateRollerSprocketProps)

export type RollerSprocketModelPropsInput = z.input<
  typeof rollerSprocketModelPropsSchema
>
export type RollerSprocketModelProps = z.output<
  typeof rollerSprocketModelPropsSchema
>
export type RollerSprocketModelDefinition = z.output<
  typeof rollerSprocketModelDefinitionSchema
>
