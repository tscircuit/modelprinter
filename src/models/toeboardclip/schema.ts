import { z } from "zod"
import { positiveGearLengthSchema as positive } from "../../gear-parameter-schemas"
import { validateToeboardClipProps } from "./validate"

const shape = {
  postOuterDiameter: positive.default(40),
  boardThickness: positive.default(20),
  height: positive.default(75),
  width: positive.default(60),
  stripThickness: positive.default(3),
  pocketDepth: positive.default(30),
  pocketLength: positive.default(40),
  clampThreadDiameter: positive.default(6),
}

export const toeboardClipModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validateToeboardClipProps)

export const toeboardClipModelDefinitionSchema = z
  .object({ fn: z.literal("toeboardclip"), ...shape })
  .strict()
  .superRefine(validateToeboardClipProps)

export type ToeboardClipModelPropsInput = z.input<
  typeof toeboardClipModelPropsSchema
>
export type ToeboardClipModelProps = z.output<
  typeof toeboardClipModelPropsSchema
>
export type ToeboardClipModelDefinition = z.output<
  typeof toeboardClipModelDefinitionSchema
>
