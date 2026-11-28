import { z } from "zod"
import { positiveGearLengthSchema as positive } from "../../gear-parameter-schemas"
import { validateHoseBarbElbowProps } from "./validate"

const shape = {
  hoseInnerDiameter: positive.default(6),
  nominalPipeSize: positive.default(6.35),
  bendCenterRadius: positive.default(15),
  ends: z
    .tuple([
      z.enum(["barb", "male", "female"]),
      z.enum(["barb", "male", "female"]),
    ])
    .default(["barb", "male"]),
  bendAngle: z.number().gt(0).max(135).default(90),
  barbs: z.number().int().min(1).max(10).default(3),
  barbPitch: positive.default(3),
  barbOuterDiameter: positive.default(7),
  hexAcrossFlats: positive.default(14),
  throughBoreDiameter: positive.default(4),
  threadStandard: z
    .enum(["asmeb1.20.1", "iso7", "bspp"])
    .default("asmeb1.20.1"),
}

export const hoseBarbElbowModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validateHoseBarbElbowProps)

export const hoseBarbElbowModelDefinitionSchema = z
  .object({ fn: z.literal("hosebarbelbow"), ...shape })
  .strict()
  .superRefine(validateHoseBarbElbowProps)

export type HoseBarbElbowModelPropsInput = z.input<
  typeof hoseBarbElbowModelPropsSchema
>
export type HoseBarbElbowModelProps = z.output<
  typeof hoseBarbElbowModelPropsSchema
>
export type HoseBarbElbowModelDefinition = z.output<
  typeof hoseBarbElbowModelDefinitionSchema
>
