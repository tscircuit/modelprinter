import { z } from "zod"
import { positiveGearLengthSchema as positive } from "../../gear-parameter-schemas"
import { validateCrossSlideViseProps } from "./validate"

const shape = {
  jawWidth: positive.default(75),
  jawHeight: positive.default(25),
  maxOpening: positive.default(80),
  length: positive.default(220),
  width: positive.default(180),
  height: positive.default(120),
  travelX: positive.default(100),
  travelY: positive.default(100),
  mountSlots: z.number().int().min(2).max(8).default(4),
  slotWidth: positive.default(8),
  slotLength: positive.default(25),
  pitchX: positive.default(180),
  pitchY: positive.default(140),
}

export const crossSlideViseModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validateCrossSlideViseProps)

export const crossSlideViseModelDefinitionSchema = z
  .object({ fn: z.literal("crossslidevise"), ...shape })
  .strict()
  .superRefine(validateCrossSlideViseProps)

export type CrossSlideViseModelPropsInput = z.input<
  typeof crossSlideViseModelPropsSchema
>
export type CrossSlideViseModelProps = z.output<
  typeof crossSlideViseModelPropsSchema
>
export type CrossSlideViseModelDefinition = z.output<
  typeof crossSlideViseModelDefinitionSchema
>
