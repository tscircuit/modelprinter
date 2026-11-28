import { z } from "zod"
import { positiveGearLengthSchema as positive } from "../../gear-parameter-schemas"
import { validateSlatwallPanelProps } from "./validate"

const shape = {
  width: positive.default(600),
  height: positive.default(600),
  thickness: positive.default(18),
  slotPitch: positive.default(75),
  slots: z.number().int().min(1).max(32).default(8),
  slotMouthHeight: positive.default(8),
  slotCavityHeight: positive.default(15),
  slotDepth: positive.default(10),
  firstSlotOffset: positive.default(37.5),
}

export const slatwallPanelModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validateSlatwallPanelProps)

export const slatwallPanelModelDefinitionSchema = z
  .object({ fn: z.literal("slatwallpanel"), ...shape })
  .strict()
  .superRefine(validateSlatwallPanelProps)

export type SlatwallPanelModelPropsInput = z.input<
  typeof slatwallPanelModelPropsSchema
>
export type SlatwallPanelModelProps = z.output<
  typeof slatwallPanelModelPropsSchema
>
export type SlatwallPanelModelDefinition = z.output<
  typeof slatwallPanelModelDefinitionSchema
>
