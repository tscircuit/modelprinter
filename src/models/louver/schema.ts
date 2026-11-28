import { z } from "zod"
import { positiveGearLengthSchema as positive } from "../../gear-parameter-schemas"
import { validateLouverProps } from "./validate"

const shape = {
  faceWidth: positive.default(300),
  faceHeight: positive.default(300),
  neckWidth: positive.default(270),
  neckHeight: positive.default(270),
  depth: positive.default(50),
  blades: z.number().int().min(2).max(30).default(6),
  bladeWidth: positive.default(50),
  bladeThickness: positive.default(1),
  bladePitch: positive.default(40),
  bladeAngle: z.number().gt(0).max(85).default(45),
  mounts: z.number().int().min(2).max(12).default(4),
  holeDiameter: positive.default(6.6),
  pitchX: positive.default(285),
  pitchY: positive.default(285),
}

export const louverModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validateLouverProps)

export const louverModelDefinitionSchema = z
  .object({ fn: z.literal("louver"), ...shape })
  .strict()
  .superRefine(validateLouverProps)

export type LouverModelPropsInput = z.input<typeof louverModelPropsSchema>
export type LouverModelProps = z.output<typeof louverModelPropsSchema>
export type LouverModelDefinition = z.output<typeof louverModelDefinitionSchema>
