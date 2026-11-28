import { z } from "zod"
import { positiveGearLengthSchema as positive } from "../../gear-parameter-schemas"
import { validateClevisHookProps } from "./validate"

const shape = {
  height: positive.default(100),
  width: positive.default(65),
  bodySection: positive.default(16),
  throatOpening: positive.default(25),
  bendRadius: positive.default(20),
  forkGap: positive.default(16),
  forkEarThickness: positive.default(8),
  pinDiameter: positive.default(12),
}

export const clevisHookModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validateClevisHookProps)

export const clevisHookModelDefinitionSchema = z
  .object({ fn: z.literal("clevishook"), ...shape })
  .strict()
  .superRefine(validateClevisHookProps)

export type ClevisHookModelPropsInput = z.input<
  typeof clevisHookModelPropsSchema
>
export type ClevisHookModelProps = z.output<typeof clevisHookModelPropsSchema>
export type ClevisHookModelDefinition = z.output<
  typeof clevisHookModelDefinitionSchema
>
