import { z } from "zod"
import { positiveGearLengthSchema as positive } from "../../gear-parameter-schemas"
import { validateRotaryShaftSealProps } from "./validate"

const shape = {
  innerDiameter: positive.default(12),
  outerDiameter: positive.default(25),
  height: positive.default(7),
  caseThickness: positive.default(0.8),
  lipOuterDiameter: positive.default(16),
  garterSpring: z.boolean().default(true),
}

export const rotaryShaftSealModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validateRotaryShaftSealProps)

export const rotaryShaftSealModelDefinitionSchema = z
  .object({ fn: z.literal("rotaryshaftseal"), ...shape })
  .strict()
  .superRefine(validateRotaryShaftSealProps)

export type RotaryShaftSealModelPropsInput = z.input<
  typeof rotaryShaftSealModelPropsSchema
>
export type RotaryShaftSealModelProps = z.output<
  typeof rotaryShaftSealModelPropsSchema
>
export type RotaryShaftSealModelDefinition = z.output<
  typeof rotaryShaftSealModelDefinitionSchema
>
