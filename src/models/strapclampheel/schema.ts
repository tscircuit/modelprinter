import { z } from "zod"
import { positiveGearLengthSchema as positive } from "../../gear-parameter-schemas"
import { validateStrapClampHeelProps } from "./validate"

const shape = {
  baseLength: positive.default(40),
  baseWidth: positive.default(30),
  height: positive.default(30),
  seatRadius: positive.default(10),
  seatDepth: positive.default(5),
  keyWidth: positive.default(12),
  keyHeight: positive.default(6),
  keyLength: positive.default(30),
}

export const strapClampHeelModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validateStrapClampHeelProps)

export const strapClampHeelModelDefinitionSchema = z
  .object({ fn: z.literal("strapclampheel"), ...shape })
  .strict()
  .superRefine(validateStrapClampHeelProps)

export type StrapClampHeelModelPropsInput = z.input<
  typeof strapClampHeelModelPropsSchema
>
export type StrapClampHeelModelProps = z.output<
  typeof strapClampHeelModelPropsSchema
>
export type StrapClampHeelModelDefinition = z.output<
  typeof strapClampHeelModelDefinitionSchema
>
