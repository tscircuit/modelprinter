import { z } from "zod"
import { positiveGearLengthSchema as positive } from "../../gear-parameter-schemas"
import { validateQuickChangeToolPostProps } from "./validate"

const shape = {
  baseWidth: positive.default(70),
  baseDepth: positive.default(70),
  height: positive.default(70),
  centerBoreDiameter: positive.default(16),
  dovetailWidth: positive.default(40),
  dovetailHeight: positive.default(10),
  dovetailAngle: z.number().gt(0).max(85).default(60),
  holderWidth: positive.default(50),
  holderHeight: positive.default(40),
  holderLength: positive.default(70),
}

export const quickChangeToolPostModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validateQuickChangeToolPostProps)

export const quickChangeToolPostModelDefinitionSchema = z
  .object({ fn: z.literal("quickchangetoolpost"), ...shape })
  .strict()
  .superRefine(validateQuickChangeToolPostProps)

export type QuickChangeToolPostModelPropsInput = z.input<
  typeof quickChangeToolPostModelPropsSchema
>
export type QuickChangeToolPostModelProps = z.output<
  typeof quickChangeToolPostModelPropsSchema
>
export type QuickChangeToolPostModelDefinition = z.output<
  typeof quickChangeToolPostModelDefinitionSchema
>
