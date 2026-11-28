import { z } from "zod"
import { positiveGearLengthSchema as positive } from "../../gear-parameter-schemas"
import { validateToolpostRiserProps } from "./validate"

const shape = {
  width: positive.default(80),
  length: positive.default(80),
  height: positive.default(50),
  topRegisterDiameter: positive.default(40),
  registerHeight: positive.default(5),
  dovetailWidth: positive.default(40),
  dovetailHeight: positive.default(10),
  dovetailAngle: z.number().gt(0).max(85).default(60),
  baseSlotWidth: positive.default(12),
  baseSlotLength: positive.default(60),
}

export const toolpostRiserModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validateToolpostRiserProps)

export const toolpostRiserModelDefinitionSchema = z
  .object({ fn: z.literal("toolpostriser"), ...shape })
  .strict()
  .superRefine(validateToolpostRiserProps)

export type ToolpostRiserModelPropsInput = z.input<
  typeof toolpostRiserModelPropsSchema
>
export type ToolpostRiserModelProps = z.output<
  typeof toolpostRiserModelPropsSchema
>
export type ToolpostRiserModelDefinition = z.output<
  typeof toolpostRiserModelDefinitionSchema
>
