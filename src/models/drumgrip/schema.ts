import { z } from "zod"
import { positiveGearLengthSchema as positive } from "../../gear-parameter-schemas"
import { validateDrumGripProps } from "./validate"

const shape = {
  span: positive.default(600),
  height: positive.default(300),
  jawWidth: positive.default(40),
  jawThickness: positive.default(12),
  jawLipDepth: positive.default(8),
  pivotDiameter: positive.default(12),
  upperHoleDiameter: positive.default(25),
  armThickness: positive.default(10),
}

export const drumGripModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validateDrumGripProps)

export const drumGripModelDefinitionSchema = z
  .object({ fn: z.literal("drumgrip"), ...shape })
  .strict()
  .superRefine(validateDrumGripProps)

export type DrumGripModelPropsInput = z.input<typeof drumGripModelPropsSchema>
export type DrumGripModelProps = z.output<typeof drumGripModelPropsSchema>
export type DrumGripModelDefinition = z.output<
  typeof drumGripModelDefinitionSchema
>
