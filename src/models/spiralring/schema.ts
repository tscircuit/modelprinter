import { z } from "zod"
import { positiveGearLengthSchema as positive } from "../../gear-parameter-schemas"
import { validateSpiralRingProps } from "./validate"

const shape = {
  innerDiameter: positive.default(20),
  outerDiameter: positive.default(24),
  stripThickness: positive.default(0.5),
  turns: z.number().int().min(2).max(8).default(2),
  axialPitch: positive.default(0.5),
  endTaperLength: positive.default(3),
  freeState: z.boolean().default(true),
}

export const spiralRingModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validateSpiralRingProps)

export const spiralRingModelDefinitionSchema = z
  .object({ fn: z.literal("spiralring"), ...shape })
  .strict()
  .superRefine(validateSpiralRingProps)

export type SpiralRingModelPropsInput = z.input<
  typeof spiralRingModelPropsSchema
>
export type SpiralRingModelProps = z.output<typeof spiralRingModelPropsSchema>
export type SpiralRingModelDefinition = z.output<
  typeof spiralRingModelDefinitionSchema
>
