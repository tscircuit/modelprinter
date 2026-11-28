import { z } from "zod"
import { positiveGearLengthSchema as positive } from "../../gear-parameter-schemas"
import { validateHoseBarbTeeProps } from "./validate"

const shape = {
  hoseInnerDiameter: positive.default(6),
  runEndToEndSpan: positive.default(40),
  ends: z
    .tuple([
      z.enum(["barb", "beaded"]),
      z.enum(["barb", "beaded"]),
      z.enum(["barb", "beaded"]),
    ])
    .default(["barb", "barb", "barb"]),
  branchAngle: z.number().gt(0).max(135).default(90),
  barbs: z.number().int().min(1).max(10).default(3),
  barbPitch: positive.default(3),
  barbOuterDiameter: positive.default(7),
  throughBoreDiameter: positive.default(4),
}

export const hoseBarbTeeModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validateHoseBarbTeeProps)

export const hoseBarbTeeModelDefinitionSchema = z
  .object({ fn: z.literal("hosebarbtee"), ...shape })
  .strict()
  .superRefine(validateHoseBarbTeeProps)

export type HoseBarbTeeModelPropsInput = z.input<
  typeof hoseBarbTeeModelPropsSchema
>
export type HoseBarbTeeModelProps = z.output<typeof hoseBarbTeeModelPropsSchema>
export type HoseBarbTeeModelDefinition = z.output<
  typeof hoseBarbTeeModelDefinitionSchema
>
