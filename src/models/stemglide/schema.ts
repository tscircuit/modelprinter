import { z } from "zod"
import { positiveGearLengthSchema as positive } from "../../gear-parameter-schemas"
import { validateStemGlideProps } from "./validate"

const shape = {
  padOuterDiameter: positive.default(25),
  padHeight: positive.default(5),
  stemOuterDiameter: positive.default(8),
  stemLength: positive.default(20),
  barbs: z.number().int().min(1).max(8).default(3),
  barbOuterDiameter: positive.default(8.5),
}

export const stemGlideModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validateStemGlideProps)

export const stemGlideModelDefinitionSchema = z
  .object({ fn: z.literal("stemglide"), ...shape })
  .strict()
  .superRefine(validateStemGlideProps)

export type StemGlideModelPropsInput = z.input<typeof stemGlideModelPropsSchema>
export type StemGlideModelProps = z.output<typeof stemGlideModelPropsSchema>
export type StemGlideModelDefinition = z.output<
  typeof stemGlideModelDefinitionSchema
>
