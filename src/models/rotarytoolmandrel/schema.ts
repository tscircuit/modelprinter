import { z } from "zod"
import { positiveGearLengthSchema as positive } from "../../gear-parameter-schemas"
import { validateRotaryToolMandrelProps } from "./validate"

const shape = {
  shankDiameter: positive.default(3),
  shankLength: positive.default(35),
  overallLength: positive.default(45),
  bossDiameter: positive.default(5),
  bossLength: positive.default(6),
  headDiameter: positive.default(8),
  headHeight: positive.default(4),
  screwThreadDiameter: positive.default(2),
}

export const rotaryToolMandrelModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validateRotaryToolMandrelProps)

export const rotaryToolMandrelModelDefinitionSchema = z
  .object({ fn: z.literal("rotarytoolmandrel"), ...shape })
  .strict()
  .superRefine(validateRotaryToolMandrelProps)

export type RotaryToolMandrelModelPropsInput = z.input<
  typeof rotaryToolMandrelModelPropsSchema
>
export type RotaryToolMandrelModelProps = z.output<
  typeof rotaryToolMandrelModelPropsSchema
>
export type RotaryToolMandrelModelDefinition = z.output<
  typeof rotaryToolMandrelModelDefinitionSchema
>
