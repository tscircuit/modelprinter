import { z } from "zod"
import { positiveGearLengthSchema as positive } from "../../gear-parameter-schemas"
import { validateRectDuctElbowProps } from "./validate"

const shape = {
  width: positive.default(200),
  height: positive.default(100),
  centerRadius: positive.default(150),
  bendAngle: z.number().gt(0).max(135).default(90),
  wallThickness: positive.default(0.8),
  flangeWidth: positive.default(20),
  holes: z.number().int().min(4).max(16).default(4),
  holeDiameter: positive.default(6.6),
  pitchX: positive.default(220),
  pitchY: positive.default(120),
}

export const rectDuctElbowModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validateRectDuctElbowProps)

export const rectDuctElbowModelDefinitionSchema = z
  .object({ fn: z.literal("rectductelbow"), ...shape })
  .strict()
  .superRefine(validateRectDuctElbowProps)

export type RectDuctElbowModelPropsInput = z.input<
  typeof rectDuctElbowModelPropsSchema
>
export type RectDuctElbowModelProps = z.output<
  typeof rectDuctElbowModelPropsSchema
>
export type RectDuctElbowModelDefinition = z.output<
  typeof rectDuctElbowModelDefinitionSchema
>
