import { z } from "zod"
import { positiveGearLengthSchema as positive } from "../../gear-parameter-schemas"
import { validateHoseBarbReducerProps } from "./validate"

const shape = {
  primaryHoseInnerDiameter: positive.default(10),
  reducedHoseInnerDiameter: positive.default(6),
  overallLength: positive.default(40),
  ends: z
    .tuple([z.enum(["barb", "beaded"]), z.enum(["barb", "beaded"])])
    .default(["barb", "barb"]),
  barbs: z.number().int().min(1).max(10).default(3),
  barbPitch: positive.default(3),
  primaryBarbOuterDiameter: positive.default(11),
  reducedBarbOuterDiameter: positive.default(7),
  throughBoreDiameter: positive.default(4),
}

export const hoseBarbReducerModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validateHoseBarbReducerProps)

export const hoseBarbReducerModelDefinitionSchema = z
  .object({ fn: z.literal("hosebarbreducer"), ...shape })
  .strict()
  .superRefine(validateHoseBarbReducerProps)

export type HoseBarbReducerModelPropsInput = z.input<
  typeof hoseBarbReducerModelPropsSchema
>
export type HoseBarbReducerModelProps = z.output<
  typeof hoseBarbReducerModelPropsSchema
>
export type HoseBarbReducerModelDefinition = z.output<
  typeof hoseBarbReducerModelDefinitionSchema
>
