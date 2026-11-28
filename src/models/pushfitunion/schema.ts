import { z } from "zod"
import { positiveGearLengthSchema as positive } from "../../gear-parameter-schemas"
import { validatePushFitUnionProps } from "./validate"

const shape = {
  tubeOuterDiameter: positive.default(6),
  overallLength: positive.default(30),
  ends: z
    .tuple([z.enum(["collet"]), z.enum(["collet"])])
    .default(["collet", "collet"]),
  colletStyle: z.enum(["sleeved", "flush", "metal"]).default("sleeved"),
  releaseRingOuterDiameter: positive.default(10),
  bodyOuterDiameter: positive.default(12),
  throughBoreDiameter: positive.default(4),
}

export const pushFitUnionModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validatePushFitUnionProps)

export const pushFitUnionModelDefinitionSchema = z
  .object({ fn: z.literal("pushfitunion"), ...shape })
  .strict()
  .superRefine(validatePushFitUnionProps)

export type PushFitUnionModelPropsInput = z.input<
  typeof pushFitUnionModelPropsSchema
>
export type PushFitUnionModelProps = z.output<
  typeof pushFitUnionModelPropsSchema
>
export type PushFitUnionModelDefinition = z.output<
  typeof pushFitUnionModelDefinitionSchema
>
