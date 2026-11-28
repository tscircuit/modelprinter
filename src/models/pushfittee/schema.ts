import { z } from "zod"
import { positiveGearLengthSchema as positive } from "../../gear-parameter-schemas"
import { validatePushFitTeeProps } from "./validate"

const shape = {
  tubeOuterDiameter: positive.default(6),
  runSpan: positive.default(35),
  ends: z
    .tuple([z.enum(["collet"]), z.enum(["collet"]), z.enum(["collet"])])
    .default(["collet", "collet", "collet"]),
  branchAngle: z.number().gt(0).max(135).default(90),
  colletStyle: z.enum(["sleeved", "flush", "metal"]).default("sleeved"),
  releaseRingOuterDiameter: positive.default(10),
  bodyOuterDiameter: positive.default(12),
}

export const pushFitTeeModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validatePushFitTeeProps)

export const pushFitTeeModelDefinitionSchema = z
  .object({ fn: z.literal("pushfittee"), ...shape })
  .strict()
  .superRefine(validatePushFitTeeProps)

export type PushFitTeeModelPropsInput = z.input<
  typeof pushFitTeeModelPropsSchema
>
export type PushFitTeeModelProps = z.output<typeof pushFitTeeModelPropsSchema>
export type PushFitTeeModelDefinition = z.output<
  typeof pushFitTeeModelDefinitionSchema
>
