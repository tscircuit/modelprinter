import { z } from "zod"
import { positiveGearLengthSchema as positive } from "../../gear-parameter-schemas"
import { validateCompressionMaleProps } from "./validate"

const shape = {
  tubeOuterDiameter: positive.default(6),
  nominalPipeSize: positive.default(6.35),
  overallLength: positive.default(30),
  ends: z
    .tuple([
      z.enum(["twinferrule", "singleferrule", "male", "female"]),
      z.enum(["twinferrule", "singleferrule", "male", "female"]),
    ])
    .default(["twinferrule", "male"]),
  ferruleSeatConeAngle: z.number().gt(0).max(60).default(20),
  nutThreadDiameter: positive.default(12),
  nutThreadPitch: positive.default(1.5),
  nutAcrossFlats: positive.default(14),
  bodyHexAcrossFlats: positive.default(14),
  threadStandard: z
    .enum(["asmeb1.20.1", "iso7", "bspp"])
    .default("asmeb1.20.1"),
}

export const compressionMaleModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validateCompressionMaleProps)

export const compressionMaleModelDefinitionSchema = z
  .object({ fn: z.literal("compressionmale"), ...shape })
  .strict()
  .superRefine(validateCompressionMaleProps)

export type CompressionMaleModelPropsInput = z.input<
  typeof compressionMaleModelPropsSchema
>
export type CompressionMaleModelProps = z.output<
  typeof compressionMaleModelPropsSchema
>
export type CompressionMaleModelDefinition = z.output<
  typeof compressionMaleModelDefinitionSchema
>
