import { z } from "zod"
import { positiveGearLengthSchema as positive } from "../../gear-parameter-schemas"
import { validateHoseBarbUnionProps } from "./validate"

const shape = {
  hoseInnerDiameter: positive.default(6),
  overallLength: positive.default(40),
  ends: z
    .tuple([z.enum(["barb", "beaded"]), z.enum(["barb", "beaded"])])
    .default(["barb", "barb"]),
  barbs: z.number().int().min(1).max(10).default(3),
  barbPitch: positive.default(3),
  barbOuterDiameter: positive.default(7),
  throughBoreDiameter: positive.default(4),
  centerCollarOuterDiameter: positive.default(8),
}

export const hoseBarbUnionModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validateHoseBarbUnionProps)

export const hoseBarbUnionModelDefinitionSchema = z
  .object({ fn: z.literal("hosebarbunion"), ...shape })
  .strict()
  .superRefine(validateHoseBarbUnionProps)

export type HoseBarbUnionModelPropsInput = z.input<
  typeof hoseBarbUnionModelPropsSchema
>
export type HoseBarbUnionModelProps = z.output<
  typeof hoseBarbUnionModelPropsSchema
>
export type HoseBarbUnionModelDefinition = z.output<
  typeof hoseBarbUnionModelDefinitionSchema
>
