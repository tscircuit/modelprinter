import { z } from "zod"
import {
  nonnegativeGearLengthSchema as nonneg,
  positiveGearLengthSchema as positive,
} from "../../gear-parameter-schemas"
import { validateElectronicsChassisProps } from "./validate"

const shape = {
  width: positive.default(220),
  depth: positive.default(150),
  height: positive.default(60),
  sheetThickness: positive.default(2),
  chassisShape: z.enum(["ubottom", "clamshell", "ltray"]).default("ubottom"),
  insideBendRadius: nonneg.default(2),
  topReturnFlangeWidth: positive.default(10),
  holes: z.number().int().min(2).max(16).default(4),
  holePitch: z.tuple([positive, positive]).default([200, 130]),
}

export const electronicsChassisModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validateElectronicsChassisProps)

export const electronicsChassisModelDefinitionSchema = z
  .object({ fn: z.literal("electronicschassis"), ...shape })
  .strict()
  .superRefine(validateElectronicsChassisProps)

export type ElectronicsChassisModelPropsInput = z.input<
  typeof electronicsChassisModelPropsSchema
>
export type ElectronicsChassisModelProps = z.output<
  typeof electronicsChassisModelPropsSchema
>
export type ElectronicsChassisModelDefinition = z.output<
  typeof electronicsChassisModelDefinitionSchema
>
