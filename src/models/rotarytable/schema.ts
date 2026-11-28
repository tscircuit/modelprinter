import { z } from "zod"
import { positiveGearLengthSchema as positive } from "../../gear-parameter-schemas"
import { validateRotaryTableProps } from "./validate"

const shape = {
  tableDiameter: positive.default(150),
  height: positive.default(80),
  tableThickness: positive.default(20),
  radialSlots: z.number().int().min(2).max(8).default(4),
  slotWidth: positive.default(12),
  slotRadiusStart: positive.default(30),
  slotRadiusEnd: positive.default(65),
  mounts: z.number().int().min(2).max(8).default(4),
  holeDiameter: positive.default(8.5),
  pitchX: positive.default(180),
  pitchY: positive.default(120),
  baseWidth: positive.default(210),
  baseLength: positive.default(150),
}

export const rotaryTableModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validateRotaryTableProps)

export const rotaryTableModelDefinitionSchema = z
  .object({ fn: z.literal("rotarytable"), ...shape })
  .strict()
  .superRefine(validateRotaryTableProps)

export type RotaryTableModelPropsInput = z.input<
  typeof rotaryTableModelPropsSchema
>
export type RotaryTableModelProps = z.output<typeof rotaryTableModelPropsSchema>
export type RotaryTableModelDefinition = z.output<
  typeof rotaryTableModelDefinitionSchema
>
