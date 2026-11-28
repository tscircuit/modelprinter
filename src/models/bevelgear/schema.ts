import { z } from "zod"
import { positiveGearLengthSchema as positive } from "../../gear-parameter-schemas"
import { validateBevelGearProps } from "./validate"

const shape = {
  teeth: z.number().int().min(8).max(120).default(20),
  module: positive.default(2),
  boreDiameter: positive.default(8),
  coneAngle: z.number().gt(0).max(80).default(45),
  faceWidth: positive.default(10),
  pressureAngle: z.number().gt(0).max(35).default(20),
  toothHand: z.enum(["straight", "left", "right"]).default("straight"),
  mountStyle: z.enum(["keyway", "plain", "setscrew"]).default("keyway"),
  keywayWidth: positive.default(3),
}

export const bevelGearModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validateBevelGearProps)

export const bevelGearModelDefinitionSchema = z
  .object({ fn: z.literal("bevelgear"), ...shape })
  .strict()
  .superRefine(validateBevelGearProps)

export type BevelGearModelPropsInput = z.input<typeof bevelGearModelPropsSchema>
export type BevelGearModelProps = z.output<typeof bevelGearModelPropsSchema>
export type BevelGearModelDefinition = z.output<
  typeof bevelGearModelDefinitionSchema
>
