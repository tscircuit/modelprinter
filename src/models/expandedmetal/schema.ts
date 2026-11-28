import { z } from "zod"
import {
  nonnegativeGearLengthSchema as nonneg,
  positiveGearLengthSchema as positive,
} from "../../gear-parameter-schemas"
import { validateExpandedMetalProps } from "./validate"

const shape = {
  length: positive.default(200),
  width: positive.default(100),
  sheetThickness: positive.default(1),
  longDiagonal: positive.default(12),
  shortDiagonal: positive.default(6),
  strandWidth: positive.default(1),
  raisedOffset: nonneg.default(0),
}

export const expandedMetalModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validateExpandedMetalProps)

export const expandedMetalModelDefinitionSchema = z
  .object({ fn: z.literal("expandedmetal"), ...shape })
  .strict()
  .superRefine(validateExpandedMetalProps)

export type ExpandedMetalModelPropsInput = z.input<
  typeof expandedMetalModelPropsSchema
>
export type ExpandedMetalModelProps = z.output<
  typeof expandedMetalModelPropsSchema
>
export type ExpandedMetalModelDefinition = z.output<
  typeof expandedMetalModelDefinitionSchema
>
