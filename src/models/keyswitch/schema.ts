import { z } from "zod"
import { positiveGearLengthSchema as positive } from "../../gear-parameter-schemas"
import { validateKeySwitchProps } from "./validate"

const shape = {
  panelCutoutDiameter: positive.default(19),
  bezelOuterDiameter: positive.default(22),
  overallLength: positive.default(35),
  positions: z.number().int().min(2).max(4).default(2),
  turnAngle: z.number().gt(0).max(180).default(90),
  straightKeySlot: z.boolean().default(true),
  threadNutMount: z.boolean().default(true),
  rearContacts: z.boolean().default(true),
}

export const keySwitchModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validateKeySwitchProps)

export const keySwitchModelDefinitionSchema = z
  .object({ fn: z.literal("keyswitch"), ...shape })
  .strict()
  .superRefine(validateKeySwitchProps)

export type KeySwitchModelPropsInput = z.input<typeof keySwitchModelPropsSchema>
export type KeySwitchModelProps = z.output<typeof keySwitchModelPropsSchema>
export type KeySwitchModelDefinition = z.output<
  typeof keySwitchModelDefinitionSchema
>
