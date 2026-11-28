import { z } from "zod"
import { positiveGearLengthSchema as positive } from "../../gear-parameter-schemas"
import { validateShelfCrossBraceProps } from "./validate"

const shape = {
  bayWidth: positive.default(900),
  bayHeight: positive.default(1200),
  strapWidth: positive.default(20),
  strapThickness: positive.default(2),
  pivotHoleDiameter: positive.default(6),
  hooks: z.number().int().min(2).max(4).default(4),
  hookWidth: positive.default(8),
  hookDepth: positive.default(6),
  hookThroat: positive.default(3),
}

export const shelfCrossBraceModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validateShelfCrossBraceProps)

export const shelfCrossBraceModelDefinitionSchema = z
  .object({ fn: z.literal("shelfcrossbrace"), ...shape })
  .strict()
  .superRefine(validateShelfCrossBraceProps)

export type ShelfCrossBraceModelPropsInput = z.input<
  typeof shelfCrossBraceModelPropsSchema
>
export type ShelfCrossBraceModelProps = z.output<
  typeof shelfCrossBraceModelPropsSchema
>
export type ShelfCrossBraceModelDefinition = z.output<
  typeof shelfCrossBraceModelDefinitionSchema
>
