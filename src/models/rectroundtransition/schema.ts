import { z } from "zod"
import {
  nonnegativeGearLengthSchema as nonnegative,
  positiveGearLengthSchema as positive,
} from "../../gear-parameter-schemas"
import { validateRectRoundTransitionProps } from "./validate"

const shape = {
  inletWidth: positive.default(200),
  inletHeight: positive.default(100),
  outletOuterDiameter: positive.default(150),
  length: positive.default(200),
  wallThickness: positive.default(0.8),
  offsetX: nonnegative.default(0),
  offsetY: nonnegative.default(0),
  flangeWidth: positive.default(20),
  holes: z.number().int().min(4).max(16).default(4),
  holeDiameter: positive.default(6.6),
  pitchX: positive.default(220),
  pitchY: positive.default(120),
}

export const rectRoundTransitionModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validateRectRoundTransitionProps)

export const rectRoundTransitionModelDefinitionSchema = z
  .object({ fn: z.literal("rectroundtransition"), ...shape })
  .strict()
  .superRefine(validateRectRoundTransitionProps)

export type RectRoundTransitionModelPropsInput = z.input<
  typeof rectRoundTransitionModelPropsSchema
>
export type RectRoundTransitionModelProps = z.output<
  typeof rectRoundTransitionModelPropsSchema
>
export type RectRoundTransitionModelDefinition = z.output<
  typeof rectRoundTransitionModelDefinitionSchema
>
