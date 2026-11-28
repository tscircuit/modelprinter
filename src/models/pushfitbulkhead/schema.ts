import { z } from "zod"
import { positiveGearLengthSchema as positive } from "../../gear-parameter-schemas"
import { validatePushFitBulkheadProps } from "./validate"

const shape = {
  tubeOuterDiameter: positive.default(6),
  panelThickness: positive.default(3),
  overallLength: positive.default(35),
  ends: z
    .tuple([z.enum(["collet"]), z.enum(["collet"])])
    .default(["collet", "collet"]),
  colletStyle: z.enum(["sleeved", "flush", "metal"]).default("sleeved"),
  releaseRingOuterDiameter: positive.default(10),
  panelThreadDiameter: positive.default(12),
  panelThreadPitch: positive.default(1),
  locknutAcrossFlats: positive.default(17),
  throughBoreDiameter: positive.default(4),
}

export const pushFitBulkheadModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validatePushFitBulkheadProps)

export const pushFitBulkheadModelDefinitionSchema = z
  .object({ fn: z.literal("pushfitbulkhead"), ...shape })
  .strict()
  .superRefine(validatePushFitBulkheadProps)

export type PushFitBulkheadModelPropsInput = z.input<
  typeof pushFitBulkheadModelPropsSchema
>
export type PushFitBulkheadModelProps = z.output<
  typeof pushFitBulkheadModelPropsSchema
>
export type PushFitBulkheadModelDefinition = z.output<
  typeof pushFitBulkheadModelDefinitionSchema
>
