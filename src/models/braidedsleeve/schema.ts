import { z } from "zod"
import { positiveGearLengthSchema as positive } from "../../gear-parameter-schemas"
import { validateBraidedSleeveProps } from "./validate"

const shape = {
  outerDiameter: positive.default(12),
  innerDiameter: positive.default(11),
  length: positive.default(100),
  strands: z.number().int().min(4).max(64).default(16),
  wireDiameter: positive.default(0.5),
  braidAngle: z.number().gt(0).max(85).default(45),
}

export const braidedSleeveModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validateBraidedSleeveProps)

export const braidedSleeveModelDefinitionSchema = z
  .object({ fn: z.literal("braidedsleeve"), ...shape })
  .strict()
  .superRefine(validateBraidedSleeveProps)

export type BraidedSleeveModelPropsInput = z.input<
  typeof braidedSleeveModelPropsSchema
>
export type BraidedSleeveModelProps = z.output<
  typeof braidedSleeveModelPropsSchema
>
export type BraidedSleeveModelDefinition = z.output<
  typeof braidedSleeveModelDefinitionSchema
>
