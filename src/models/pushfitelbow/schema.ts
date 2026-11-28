import { z } from "zod"
import { positiveGearLengthSchema as positive } from "../../gear-parameter-schemas"
import { validatePushFitElbowProps } from "./validate"

const shape = {
  tubeOuterDiameter: positive.default(6),
  nominalPipeSize: positive.default(3.175),
  legReachRadius: positive.default(15),
  ends: z
    .tuple([
      z.enum(["collet", "male", "female"]),
      z.enum(["collet", "male", "female"]),
    ])
    .default(["collet", "male"]),
  colletStyle: z.enum(["sleeved", "flush", "metal"]).default("sleeved"),
  elbowAngle: z.number().gt(0).max(135).default(90),
  releaseRingOuterDiameter: positive.default(10),
  bodyOuterDiameter: positive.default(12),
  hexAcrossFlats: positive.default(12),
  threadStandard: z
    .enum(["asmeb1.20.1", "iso7", "bspp"])
    .default("asmeb1.20.1"),
}

export const pushFitElbowModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validatePushFitElbowProps)

export const pushFitElbowModelDefinitionSchema = z
  .object({ fn: z.literal("pushfitelbow"), ...shape })
  .strict()
  .superRefine(validatePushFitElbowProps)

export type PushFitElbowModelPropsInput = z.input<
  typeof pushFitElbowModelPropsSchema
>
export type PushFitElbowModelProps = z.output<
  typeof pushFitElbowModelPropsSchema
>
export type PushFitElbowModelDefinition = z.output<
  typeof pushFitElbowModelDefinitionSchema
>
