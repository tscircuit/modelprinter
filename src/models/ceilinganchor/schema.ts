import { z } from "zod"
import { positiveGearLengthSchema as positive } from "../../gear-parameter-schemas"
import { validateCeilingAnchorProps } from "./validate"

const shape = {
  shankDiameter: positive.default(6),
  shankLength: positive.default(40),
  eyeInnerDiameter: positive.default(8),
  eyeWireDiameter: positive.default(3),
  clipOuterDiameter: positive.default(7),
  clipLength: positive.default(10),
  coneOuterDiameter: positive.default(7),
  coneLength: positive.default(6),
  unset: z.boolean().default(true),
}

export const ceilingAnchorModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validateCeilingAnchorProps)

export const ceilingAnchorModelDefinitionSchema = z
  .object({ fn: z.literal("ceilinganchor"), ...shape })
  .strict()
  .superRefine(validateCeilingAnchorProps)

export type CeilingAnchorModelPropsInput = z.input<
  typeof ceilingAnchorModelPropsSchema
>
export type CeilingAnchorModelProps = z.output<
  typeof ceilingAnchorModelPropsSchema
>
export type CeilingAnchorModelDefinition = z.output<
  typeof ceilingAnchorModelDefinitionSchema
>
