import { z } from "zod"
import { positiveGearLengthSchema as positive } from "../../gear-parameter-schemas"
import { validateDiamondLocatingPinProps } from "./validate"

const shape = {
  shankDiameter: positive.default(12),
  shankLength: positive.default(20),
  overallHeight: positive.default(35),
  tipOuterDiameter: positive.default(10),
  tipLength: positive.default(10),
  flatAcrossFlats: positive.default(6),
  threadDiameter: positive.default(8),
  threadLength: positive.default(10),
  shoulderDiameter: positive.default(16),
}

export const diamondLocatingPinModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validateDiamondLocatingPinProps)

export const diamondLocatingPinModelDefinitionSchema = z
  .object({ fn: z.literal("diamondlocatingpin"), ...shape })
  .strict()
  .superRefine(validateDiamondLocatingPinProps)

export type DiamondLocatingPinModelPropsInput = z.input<
  typeof diamondLocatingPinModelPropsSchema
>
export type DiamondLocatingPinModelProps = z.output<
  typeof diamondLocatingPinModelPropsSchema
>
export type DiamondLocatingPinModelDefinition = z.output<
  typeof diamondLocatingPinModelDefinitionSchema
>
