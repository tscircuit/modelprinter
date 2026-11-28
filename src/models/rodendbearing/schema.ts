import { z } from "zod"
import { positiveGearLengthSchema as positive } from "../../gear-parameter-schemas"
import { validateRodEndBearingProps } from "./validate"

const shape = {
  boreDiameter: positive.default(8),
  threadSize: positive.default(8),
  housingOuterWidth: positive.default(20),
  threadGender: z.enum(["male", "female"]).default("male"),
  shankLength: positive.default(25),
}

export const rodEndBearingModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validateRodEndBearingProps)

export const rodEndBearingModelDefinitionSchema = z
  .object({ fn: z.literal("rodendbearing"), ...shape })
  .strict()
  .superRefine(validateRodEndBearingProps)

export type RodEndBearingModelPropsInput = z.input<
  typeof rodEndBearingModelPropsSchema
>
export type RodEndBearingModelProps = z.output<
  typeof rodEndBearingModelPropsSchema
>
export type RodEndBearingModelDefinition = z.output<
  typeof rodEndBearingModelDefinitionSchema
>
