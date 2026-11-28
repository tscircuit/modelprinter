import { z } from "zod"
import { positiveGearLengthSchema as positive } from "../../gear-parameter-schemas"
import { validateSerratedGratingProps } from "./validate"

const shape = {
  length: positive.default(300),
  width: positive.default(200),
  bearingBarHeight: positive.default(25),
  bearingBarThickness: positive.default(3),
  bearingBarPitch: positive.default(25),
  crossBarThickness: positive.default(3),
  crossBarPitch: positive.default(50),
  toothDepth: positive.default(3),
  toothPitch: positive.default(6),
  crossBarHeight: positive.default(5),
}

export const serratedGratingModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validateSerratedGratingProps)

export const serratedGratingModelDefinitionSchema = z
  .object({ fn: z.literal("serratedgrating"), ...shape })
  .strict()
  .superRefine(validateSerratedGratingProps)

export type SerratedGratingModelPropsInput = z.input<
  typeof serratedGratingModelPropsSchema
>
export type SerratedGratingModelProps = z.output<
  typeof serratedGratingModelPropsSchema
>
export type SerratedGratingModelDefinition = z.output<
  typeof serratedGratingModelDefinitionSchema
>
