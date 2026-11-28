import { z } from "zod"
import { positiveGearLengthSchema as positive } from "../../gear-parameter-schemas"
import { validateCompressionUnionProps } from "./validate"

const shape = {
  tubeOuterDiameter: positive.default(6),
  overallLength: positive.default(35),
  ends: z
    .tuple([
      z.enum(["twinferrule", "singleferrule"]),
      z.enum(["twinferrule", "singleferrule"]),
    ])
    .default(["twinferrule", "twinferrule"]),
  ferruleSeatConeAngle: z.number().gt(0).max(60).default(20),
  nutThreadDiameter: positive.default(12),
  nutThreadPitch: positive.default(1.5),
  nutAcrossFlats: positive.default(14),
  throughBoreDiameter: positive.default(4),
}

export const compressionUnionModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validateCompressionUnionProps)

export const compressionUnionModelDefinitionSchema = z
  .object({ fn: z.literal("compressionunion"), ...shape })
  .strict()
  .superRefine(validateCompressionUnionProps)

export type CompressionUnionModelPropsInput = z.input<
  typeof compressionUnionModelPropsSchema
>
export type CompressionUnionModelProps = z.output<
  typeof compressionUnionModelPropsSchema
>
export type CompressionUnionModelDefinition = z.output<
  typeof compressionUnionModelDefinitionSchema
>
