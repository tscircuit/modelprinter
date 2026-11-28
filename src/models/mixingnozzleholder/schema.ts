import { z } from "zod"
import { positiveGearLengthSchema as positive } from "../../gear-parameter-schemas"
import { validateMixingNozzleHolderProps } from "./validate"

const shape = {
  seatEntryDiameter: positive.default(12),
  seatExitDiameter: positive.default(8),
  seatLength: positive.default(20),
  overallLength: positive.default(50),
  splitSlotWidth: positive.default(2),
  baseWidth: positive.default(40),
  baseLength: positive.default(60),
  baseThickness: positive.default(8),
  mountSlots: z.number().int().min(1).max(4).default(2),
  slotWidth: positive.default(6),
  slotLength: positive.default(20),
  slotPitch: positive.default(30),
}

export const mixingNozzleHolderModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validateMixingNozzleHolderProps)

export const mixingNozzleHolderModelDefinitionSchema = z
  .object({ fn: z.literal("mixingnozzleholder"), ...shape })
  .strict()
  .superRefine(validateMixingNozzleHolderProps)

export type MixingNozzleHolderModelPropsInput = z.input<
  typeof mixingNozzleHolderModelPropsSchema
>
export type MixingNozzleHolderModelProps = z.output<
  typeof mixingNozzleHolderModelPropsSchema
>
export type MixingNozzleHolderModelDefinition = z.output<
  typeof mixingNozzleHolderModelDefinitionSchema
>
