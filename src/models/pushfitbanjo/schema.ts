import { z } from "zod"
import { positiveGearLengthSchema as positive } from "../../gear-parameter-schemas"
import { validatePushFitBanjoProps } from "./validate"

const shape = {
  tubeOuterDiameter: positive.default(6),
  boltThreadDiameter: positive.default(10),
  threadPitch: positive.default(1),
  boltHeight: positive.default(25),
  releaseRingDiameter: positive.default(10),
  banjoEyeOuterDiameter: positive.default(20),
  banjoEyeThickness: positive.default(8),
  sleevedCollet: z.boolean().default(true),
}

export const pushFitBanjoModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validatePushFitBanjoProps)

export const pushFitBanjoModelDefinitionSchema = z
  .object({ fn: z.literal("pushfitbanjo"), ...shape })
  .strict()
  .superRefine(validatePushFitBanjoProps)

export type PushFitBanjoModelPropsInput = z.input<
  typeof pushFitBanjoModelPropsSchema
>
export type PushFitBanjoModelProps = z.output<
  typeof pushFitBanjoModelPropsSchema
>
export type PushFitBanjoModelDefinition = z.output<
  typeof pushFitBanjoModelDefinitionSchema
>
