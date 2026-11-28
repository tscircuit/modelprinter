import { z } from "zod"
import { positiveGearLengthSchema as positive } from "../../gear-parameter-schemas"
import { validateDuctSaddleProps } from "./validate"

const shape = {
  ductOuterDiameter: positive.default(150),
  contactAngle: z.number().gt(0).max(180).default(120),
  cradleWidth: positive.default(50),
  thickness: positive.default(2),
  baseLength: positive.default(160),
  baseWidth: positive.default(50),
  holes: z.number().int().min(2).max(8).default(2),
  holeDiameter: positive.default(8.5),
  holePitch: positive.default(130),
}

export const ductSaddleModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validateDuctSaddleProps)

export const ductSaddleModelDefinitionSchema = z
  .object({ fn: z.literal("ductsaddle"), ...shape })
  .strict()
  .superRefine(validateDuctSaddleProps)

export type DuctSaddleModelPropsInput = z.input<
  typeof ductSaddleModelPropsSchema
>
export type DuctSaddleModelProps = z.output<typeof ductSaddleModelPropsSchema>
export type DuctSaddleModelDefinition = z.output<
  typeof ductSaddleModelDefinitionSchema
>
