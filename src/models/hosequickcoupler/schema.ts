import { z } from "zod"
import { positiveGearLengthSchema as positive } from "../../gear-parameter-schemas"
import { validateHoseQuickCouplerProps } from "./validate"

const shape = {
  hoseInnerDiameter: positive.default(8),
  sleeveOuterDiameter: positive.default(22),
  overallLength: positive.default(50),
  latchMechanism: z
    .enum(["customballlock", "iso7241", "industrial"])
    .default("customballlock"),
  tailEndStyle: z.enum(["barb", "pushlock", "ferrule"]).default("barb"),
  matingPlugOuterDiameter: positive.default(12),
  ballLockGrooveWidth: positive.default(2),
  barbCrestOuterDiameter: positive.default(9),
  releaseSleeveLength: positive.default(20),
}

export const hoseQuickCouplerModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validateHoseQuickCouplerProps)

export const hoseQuickCouplerModelDefinitionSchema = z
  .object({ fn: z.literal("hosequickcoupler"), ...shape })
  .strict()
  .superRefine(validateHoseQuickCouplerProps)

export type HoseQuickCouplerModelPropsInput = z.input<
  typeof hoseQuickCouplerModelPropsSchema
>
export type HoseQuickCouplerModelProps = z.output<
  typeof hoseQuickCouplerModelPropsSchema
>
export type HoseQuickCouplerModelDefinition = z.output<
  typeof hoseQuickCouplerModelDefinitionSchema
>
