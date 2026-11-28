import { z } from "zod"
import { positiveGearLengthSchema as positive } from "../../gear-parameter-schemas"
import { validatePushFitMaleProps } from "./validate"

const shape = {
  tubeOuterDiameter: positive.default(6),
  nominalPipeSize: positive.default(3.175),
  overallLength: positive.default(25),
  ends: z
    .tuple([
      z.enum(["collet", "male", "female"]),
      z.enum(["collet", "male", "female"]),
    ])
    .default(["collet", "male"]),
  colletStyle: z.enum(["sleeved", "flush", "metal"]).default("sleeved"),
  releaseRingOuterDiameter: positive.default(10),
  bodyOuterDiameter: positive.default(12),
  hexAcrossFlats: positive.default(12),
  throughBoreDiameter: positive.default(4),
  threadStandard: z
    .enum(["asmeb1.20.1", "iso7", "bspp"])
    .default("asmeb1.20.1"),
}

export const pushFitMaleModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validatePushFitMaleProps)

export const pushFitMaleModelDefinitionSchema = z
  .object({ fn: z.literal("pushfitmale"), ...shape })
  .strict()
  .superRefine(validatePushFitMaleProps)

export type PushFitMaleModelPropsInput = z.input<
  typeof pushFitMaleModelPropsSchema
>
export type PushFitMaleModelProps = z.output<typeof pushFitMaleModelPropsSchema>
export type PushFitMaleModelDefinition = z.output<
  typeof pushFitMaleModelDefinitionSchema
>
