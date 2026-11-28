import { z } from "zod"
import { positiveGearLengthSchema as positive } from "../../gear-parameter-schemas"
import { validateHoseBarbDoubleElbowProps } from "./validate"

const shape = {
  hoseInnerDiameter: positive.default(6),
  bendCenterRadius: positive.default(15),
  ends: z
    .tuple([z.enum(["barb", "beaded"]), z.enum(["barb", "beaded"])])
    .default(["barb", "barb"]),
  bendAngle: z.number().gt(0).max(135).default(90),
  barbs: z.number().int().min(1).max(10).default(3),
  barbPitch: positive.default(3),
  barbOuterDiameter: positive.default(7),
  throughBoreDiameter: positive.default(4),
}

export const hoseBarbDoubleElbowModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validateHoseBarbDoubleElbowProps)

export const hoseBarbDoubleElbowModelDefinitionSchema = z
  .object({ fn: z.literal("hosebarbdoubleelbow"), ...shape })
  .strict()
  .superRefine(validateHoseBarbDoubleElbowProps)

export type HoseBarbDoubleElbowModelPropsInput = z.input<
  typeof hoseBarbDoubleElbowModelPropsSchema
>
export type HoseBarbDoubleElbowModelProps = z.output<
  typeof hoseBarbDoubleElbowModelPropsSchema
>
export type HoseBarbDoubleElbowModelDefinition = z.output<
  typeof hoseBarbDoubleElbowModelDefinitionSchema
>
