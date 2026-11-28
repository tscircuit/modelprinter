import { z } from "zod"
import { positiveGearLengthSchema as positive } from "../../gear-parameter-schemas"
import { validatePushFitCrossProps } from "./validate"

const shape = {
  tubeOuterDiameter: positive.default(6),
  armSpan: positive.default(40),
  branchAngle: z.number().gt(0).max(120).default(90),
  releaseRingDiameter: positive.default(10),
  bodyOuterDiameter: positive.default(12),
  sleevedCollet: z.boolean().default(true),
}

export const pushFitCrossModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validatePushFitCrossProps)

export const pushFitCrossModelDefinitionSchema = z
  .object({ fn: z.literal("pushfitcross"), ...shape })
  .strict()
  .superRefine(validatePushFitCrossProps)

export type PushFitCrossModelPropsInput = z.input<
  typeof pushFitCrossModelPropsSchema
>
export type PushFitCrossModelProps = z.output<
  typeof pushFitCrossModelPropsSchema
>
export type PushFitCrossModelDefinition = z.output<
  typeof pushFitCrossModelDefinitionSchema
>
