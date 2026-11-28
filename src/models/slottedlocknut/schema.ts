import { z } from "zod"
import { positiveGearLengthSchema as positive } from "../../gear-parameter-schemas"
import { validateSlottedLockNutProps } from "./validate"

const shape = {
  threadDiameter: positive.default(6),
  acrossFlats: positive.default(10),
  height: positive.default(7),
  slots: z.number().int().min(2).max(8).default(3),
  slotWidth: positive.default(1),
  slotDepth: positive.default(3),
  topInnerDiameter: positive.default(5.8),
  taperedCrown: z.boolean().default(true),
}

export const slottedLockNutModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validateSlottedLockNutProps)

export const slottedLockNutModelDefinitionSchema = z
  .object({ fn: z.literal("slottedlocknut"), ...shape })
  .strict()
  .superRefine(validateSlottedLockNutProps)

export type SlottedLockNutModelPropsInput = z.input<
  typeof slottedLockNutModelPropsSchema
>
export type SlottedLockNutModelProps = z.output<
  typeof slottedLockNutModelPropsSchema
>
export type SlottedLockNutModelDefinition = z.output<
  typeof slottedLockNutModelDefinitionSchema
>
