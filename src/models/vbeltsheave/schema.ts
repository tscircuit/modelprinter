import { z } from "zod"
import { positiveGearLengthSchema as positive } from "../../gear-parameter-schemas"
import { validateVBeltSheaveProps } from "./validate"

const shape = {
  outerDiameter: positive.default(80),
  boreDiameter: positive.default(12),
  rimWidth: positive.default(20),
  grooveTopWidth: positive.default(12),
  beltProfile: z.enum(["customv", "spa", "spb", "3v"]).default("customv"),
  grooveAngle: z.number().gt(0).max(60).default(40),
  grooveDepth: positive.default(6),
  mountStyle: z.enum(["keyway", "plain", "taperlock"]).default("keyway"),
  keywayWidth: positive.default(4),
}

export const vBeltSheaveModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validateVBeltSheaveProps)

export const vBeltSheaveModelDefinitionSchema = z
  .object({ fn: z.literal("vbeltsheave"), ...shape })
  .strict()
  .superRefine(validateVBeltSheaveProps)

export type VBeltSheaveModelPropsInput = z.input<
  typeof vBeltSheaveModelPropsSchema
>
export type VBeltSheaveModelProps = z.output<typeof vBeltSheaveModelPropsSchema>
export type VBeltSheaveModelDefinition = z.output<
  typeof vBeltSheaveModelDefinitionSchema
>
