import { z } from "zod"
import { positiveGearLengthSchema as positive } from "../../gear-parameter-schemas"
import { validateHoseBarbAdapterProps } from "./validate"

const shape = {
  hoseInnerDiameter: positive.default(6),
  nominalPipeSize: positive.default(6.35),
  overallLength: positive.default(30),
  ends: z
    .tuple([
      z.enum(["barb", "male", "female"]),
      z.enum(["barb", "male", "female"]),
    ])
    .default(["barb", "male"]),
  barbs: z.number().int().min(1).max(10).default(3),
  barbPitch: positive.default(3),
  barbOuterDiameter: positive.default(7),
  hexAcrossFlats: positive.default(14),
  throughBoreDiameter: positive.default(4),
  threadStandard: z
    .enum(["asmeb1.20.1", "iso7", "bspp"])
    .default("asmeb1.20.1"),
}

export const hoseBarbAdapterModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validateHoseBarbAdapterProps)

export const hoseBarbAdapterModelDefinitionSchema = z
  .object({ fn: z.literal("hosebarbadapter"), ...shape })
  .strict()
  .superRefine(validateHoseBarbAdapterProps)

export type HoseBarbAdapterModelPropsInput = z.input<
  typeof hoseBarbAdapterModelPropsSchema
>
export type HoseBarbAdapterModelProps = z.output<
  typeof hoseBarbAdapterModelPropsSchema
>
export type HoseBarbAdapterModelDefinition = z.output<
  typeof hoseBarbAdapterModelDefinitionSchema
>
