import { z } from "zod"
import { positiveGearLengthSchema as positive } from "../../gear-parameter-schemas"
import { validateShieldAnchorProps } from "./validate"

const shape = {
  threadDiameter: positive.default(8),
  outerDiameter: positive.default(14),
  overallLength: positive.default(40),
  segments: z.number().int().min(2).max(4).default(2),
  shellWall: positive.default(2),
  threadDepth: positive.default(12),
  coneOuterDiameter: positive.default(12),
  coneLength: positive.default(10),
  unset: z.boolean().default(true),
}

export const shieldAnchorModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validateShieldAnchorProps)

export const shieldAnchorModelDefinitionSchema = z
  .object({ fn: z.literal("shieldanchor"), ...shape })
  .strict()
  .superRefine(validateShieldAnchorProps)

export type ShieldAnchorModelPropsInput = z.input<
  typeof shieldAnchorModelPropsSchema
>
export type ShieldAnchorModelProps = z.output<
  typeof shieldAnchorModelPropsSchema
>
export type ShieldAnchorModelDefinition = z.output<
  typeof shieldAnchorModelDefinitionSchema
>
