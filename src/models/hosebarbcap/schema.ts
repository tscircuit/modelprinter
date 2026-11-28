import { z } from "zod"
import { positiveGearLengthSchema as positive } from "../../gear-parameter-schemas"
import { validateHoseBarbCapProps } from "./validate"

const shape = {
  hoseInnerDiameter: positive.default(6),
  overallLength: positive.default(20),
  endStyle: z.enum(["barb", "beaded"]).default("barb"),
  barbs: z.number().int().min(1).max(10).default(3),
  barbPitch: positive.default(3),
  barbOuterDiameter: positive.default(7),
  headOuterDiameter: positive.default(9),
  coreProfile: z.enum(["solid", "hollow"]).default("solid"),
}

export const hoseBarbCapModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validateHoseBarbCapProps)

export const hoseBarbCapModelDefinitionSchema = z
  .object({ fn: z.literal("hosebarbcap"), ...shape })
  .strict()
  .superRefine(validateHoseBarbCapProps)

export type HoseBarbCapModelPropsInput = z.input<
  typeof hoseBarbCapModelPropsSchema
>
export type HoseBarbCapModelProps = z.output<typeof hoseBarbCapModelPropsSchema>
export type HoseBarbCapModelDefinition = z.output<
  typeof hoseBarbCapModelDefinitionSchema
>
