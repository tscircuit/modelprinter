import { z } from "zod"
import { positiveGearLengthSchema as positive } from "../../gear-parameter-schemas"
import { validateFlatWasherProps } from "./validate"

const shape = {
  standard: z
    .enum(["iso7089", "iso7090", "iso7093", "custom"])
    .default("iso7089"),
  nominalSize: positive.default(6),
  innerDiameter: positive.default(6.4),
  outerDiameter: positive.default(12),
  thickness: positive.default(1.6),
}

export const flatWasherModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validateFlatWasherProps)

export const flatWasherModelDefinitionSchema = z
  .object({ fn: z.literal("flatwasher"), ...shape })
  .strict()
  .superRefine(validateFlatWasherProps)

export type FlatWasherModelPropsInput = z.input<
  typeof flatWasherModelPropsSchema
>
export type FlatWasherModelProps = z.output<typeof flatWasherModelPropsSchema>
export type FlatWasherModelDefinition = z.output<
  typeof flatWasherModelDefinitionSchema
>
