import { z } from "zod"
import { positiveGearLengthSchema as positive } from "../../gear-parameter-schemas"
import { validateToolholderPullStudProps } from "./validate"

const shape = {
  threadDiameter: positive.default(12),
  threadLength: positive.default(18),
  length: positive.default(45),
  headDiameter: positive.default(18),
  headHeight: positive.default(6),
  headAngle: z.number().gt(0).max(85).default(45),
  neckDiameter: positive.default(10),
  neckLength: positive.default(8),
  shoulderDiameter: positive.default(16),
}

export const toolholderPullStudModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validateToolholderPullStudProps)

export const toolholderPullStudModelDefinitionSchema = z
  .object({ fn: z.literal("toolholderpullstud"), ...shape })
  .strict()
  .superRefine(validateToolholderPullStudProps)

export type ToolholderPullStudModelPropsInput = z.input<
  typeof toolholderPullStudModelPropsSchema
>
export type ToolholderPullStudModelProps = z.output<
  typeof toolholderPullStudModelPropsSchema
>
export type ToolholderPullStudModelDefinition = z.output<
  typeof toolholderPullStudModelDefinitionSchema
>
