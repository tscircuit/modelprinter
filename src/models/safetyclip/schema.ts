import { z } from "zod"
import { positiveGearLengthSchema as positive } from "../../gear-parameter-schemas"
import { validateSafetyClipProps } from "./validate"

const shape = {
  width: positive.default(10),
  length: positive.default(25),
  stripThickness: positive.default(0.8),
  jawGap: positive.default(3),
  slotWidth: positive.default(4),
  slotLength: positive.default(15),
  uForm: z.boolean().default(true),
  hookedEnds: z.boolean().default(true),
}

export const safetyClipModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validateSafetyClipProps)

export const safetyClipModelDefinitionSchema = z
  .object({ fn: z.literal("safetyclip"), ...shape })
  .strict()
  .superRefine(validateSafetyClipProps)

export type SafetyClipModelPropsInput = z.input<
  typeof safetyClipModelPropsSchema
>
export type SafetyClipModelProps = z.output<typeof safetyClipModelPropsSchema>
export type SafetyClipModelDefinition = z.output<
  typeof safetyClipModelDefinitionSchema
>
