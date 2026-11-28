import { z } from "zod"
import { positiveGearLengthSchema as positive } from "../../gear-parameter-schemas"
import { validateHoseQuickPlugProps } from "./validate"

const shape = {
  hoseInnerDiameter: positive.default(8),
  plugOuterDiameter: positive.default(12),
  overallLength: positive.default(40),
  latchProfile: z
    .enum(["customballlock", "iso7241", "industrial"])
    .default("customballlock"),
  tailEndStyle: z.enum(["barb", "pushlock"]).default("barb"),
  lockingGrooveWidth: positive.default(2),
  lockingGrooveRootDiameter: positive.default(10),
  barbCrestOuterDiameter: positive.default(9),
}

export const hoseQuickPlugModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validateHoseQuickPlugProps)

export const hoseQuickPlugModelDefinitionSchema = z
  .object({ fn: z.literal("hosequickplug"), ...shape })
  .strict()
  .superRefine(validateHoseQuickPlugProps)

export type HoseQuickPlugModelPropsInput = z.input<
  typeof hoseQuickPlugModelPropsSchema
>
export type HoseQuickPlugModelProps = z.output<
  typeof hoseQuickPlugModelPropsSchema
>
export type HoseQuickPlugModelDefinition = z.output<
  typeof hoseQuickPlugModelDefinitionSchema
>
