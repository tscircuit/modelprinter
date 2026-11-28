import { z } from "zod"
import { positiveGearLengthSchema as positive } from "../../gear-parameter-schemas"
import { validateWireThimbleProps } from "./validate"

const shape = {
  length: positive.default(60),
  width: positive.default(35),
  sheetThickness: positive.default(2),
  grooveWidth: positive.default(6),
  grooveRadius: positive.default(3),
  noseRadius: positive.default(6),
  crownRadius: positive.default(14),
}

export const wireThimbleModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validateWireThimbleProps)

export const wireThimbleModelDefinitionSchema = z
  .object({ fn: z.literal("wirethimble"), ...shape })
  .strict()
  .superRefine(validateWireThimbleProps)

export type WireThimbleModelPropsInput = z.input<
  typeof wireThimbleModelPropsSchema
>
export type WireThimbleModelProps = z.output<typeof wireThimbleModelPropsSchema>
export type WireThimbleModelDefinition = z.output<
  typeof wireThimbleModelDefinitionSchema
>
