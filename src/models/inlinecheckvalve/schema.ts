import { z } from "zod"
import { positiveGearLengthSchema as positive } from "../../gear-parameter-schemas"
import { validateInlineCheckValveProps } from "./validate"

const shape = {
  nominalPipeSize: positive.default(6.35),
  overallLength: positive.default(45),
  ends: z
    .tuple([z.enum(["female", "male"]), z.enum(["female", "male"])])
    .default(["female", "female"]),
  internalMechanism: z
    .enum(["axialspringpoppet", "ballcheck", "duckbill"])
    .default("axialspringpoppet"),
  bodyOuterDiameter: positive.default(20),
  seatBoreDiameter: positive.default(8),
  threadStandard: z
    .enum(["asmeb1.20.1", "iso7", "bspp"])
    .default("asmeb1.20.1"),
}

export const inlineCheckValveModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validateInlineCheckValveProps)

export const inlineCheckValveModelDefinitionSchema = z
  .object({ fn: z.literal("inlinecheckvalve"), ...shape })
  .strict()
  .superRefine(validateInlineCheckValveProps)

export type InlineCheckValveModelPropsInput = z.input<
  typeof inlineCheckValveModelPropsSchema
>
export type InlineCheckValveModelProps = z.output<
  typeof inlineCheckValveModelPropsSchema
>
export type InlineCheckValveModelDefinition = z.output<
  typeof inlineCheckValveModelDefinitionSchema
>
