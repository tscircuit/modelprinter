import { z } from "zod"
import { positiveGearLengthSchema as positive } from "../../gear-parameter-schemas"
import { validatePressureGaugeProps } from "./validate"

const shape = {
  dialOuterDiameter: positive.default(50),
  stemPipeSize: positive.default(6.35),
  caseDepth: positive.default(25),
  mountLocation: z
    .enum(["bottomstem", "backstem", "panel"])
    .default("bottomstem"),
  caseShape: z.enum(["round", "square"]).default("round"),
  bezelOuterDiameter: positive.default(54),
  stemGender: z.enum(["male", "female"]).default("male"),
  dialFaceStyle: z
    .enum(["plain", "graduated", "liquidfilled"])
    .default("plain"),
  stemLength: positive.default(15),
  threadStandard: z
    .enum(["asmeb1.20.1", "iso7", "bspp"])
    .default("asmeb1.20.1"),
}

export const pressureGaugeModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validatePressureGaugeProps)

export const pressureGaugeModelDefinitionSchema = z
  .object({ fn: z.literal("pressuregauge"), ...shape })
  .strict()
  .superRefine(validatePressureGaugeProps)

export type PressureGaugeModelPropsInput = z.input<
  typeof pressureGaugeModelPropsSchema
>
export type PressureGaugeModelProps = z.output<
  typeof pressureGaugeModelPropsSchema
>
export type PressureGaugeModelDefinition = z.output<
  typeof pressureGaugeModelDefinitionSchema
>
