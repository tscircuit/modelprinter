import { z } from "zod"
import { positiveGearLengthSchema as positive } from "../../gear-parameter-schemas"
import { validateRotarySelectorProps } from "./validate"

const shape = {
  panelCutoutDiameter: positive.default(22.5),
  bezelOuterDiameter: positive.default(30),
  overallLength: positive.default(45),
  positions: z.number().int().min(2).max(8).default(3),
  throwAngle: z.number().gt(0).max(120).default(45),
  pointerKnob: z.boolean().default(true),
  threadNutMount: z.boolean().default(true),
}

export const rotarySelectorModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validateRotarySelectorProps)

export const rotarySelectorModelDefinitionSchema = z
  .object({ fn: z.literal("rotaryselector"), ...shape })
  .strict()
  .superRefine(validateRotarySelectorProps)

export type RotarySelectorModelPropsInput = z.input<
  typeof rotarySelectorModelPropsSchema
>
export type RotarySelectorModelProps = z.output<
  typeof rotarySelectorModelPropsSchema
>
export type RotarySelectorModelDefinition = z.output<
  typeof rotarySelectorModelDefinitionSchema
>
