import { z } from "zod"
import { positiveGearLengthSchema as positive } from "../../gear-parameter-schemas"
import { validateHogRingProps } from "./validate"

const shape = {
  wireDiameter: positive.default(2),
  width: positive.default(15),
  height: positive.default(12),
  entryGap: positive.default(8),
  cForm: z.boolean().default(true),
  pointedTips: z.boolean().default(true),
  openState: z.boolean().default(true),
}

export const hogRingModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validateHogRingProps)

export const hogRingModelDefinitionSchema = z
  .object({ fn: z.literal("hogring"), ...shape })
  .strict()
  .superRefine(validateHogRingProps)

export type HogRingModelPropsInput = z.input<typeof hogRingModelPropsSchema>
export type HogRingModelProps = z.output<typeof hogRingModelPropsSchema>
export type HogRingModelDefinition = z.output<
  typeof hogRingModelDefinitionSchema
>
