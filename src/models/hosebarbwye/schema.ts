import { z } from "zod"
import { positiveGearLengthSchema as positive } from "../../gear-parameter-schemas"
import { validateHoseBarbWyeProps } from "./validate"

const shape = {
  hoseInnerDiameter: positive.default(6),
  includedBranchAngle: z.number().gt(0).max(120).default(60),
  overallAxialSpan: positive.default(40),
  ends: z
    .tuple([
      z.enum(["barb", "beaded"]),
      z.enum(["barb", "beaded"]),
      z.enum(["barb", "beaded"]),
    ])
    .default(["barb", "barb", "barb"]),
  wyeTopology: z.enum(["symmetryy", "truewye", "lateral"]).default("symmetryy"),
  barbs: z.number().int().min(1).max(10).default(3),
  barbPitch: positive.default(3),
  barbOuterDiameter: positive.default(7),
  throughBoreDiameter: positive.default(4),
}

export const hoseBarbWyeModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validateHoseBarbWyeProps)

export const hoseBarbWyeModelDefinitionSchema = z
  .object({ fn: z.literal("hosebarbwye"), ...shape })
  .strict()
  .superRefine(validateHoseBarbWyeProps)

export type HoseBarbWyeModelPropsInput = z.input<
  typeof hoseBarbWyeModelPropsSchema
>
export type HoseBarbWyeModelProps = z.output<typeof hoseBarbWyeModelPropsSchema>
export type HoseBarbWyeModelDefinition = z.output<
  typeof hoseBarbWyeModelDefinitionSchema
>
