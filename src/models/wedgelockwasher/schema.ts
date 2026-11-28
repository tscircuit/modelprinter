import { z } from "zod"
import { positiveGearLengthSchema as positive } from "../../gear-parameter-schemas"
import { validateWedgeLockWasherProps } from "./validate"

const shape = {
  innerDiameter: positive.default(6.4),
  outerDiameter: positive.default(13.5),
  pairHeight: positive.default(2.5),
  parts: z.number().int().min(2).max(2).default(2),
  cams: z.number().int().min(6).max(36).default(12),
  camRise: positive.default(0.3),
  serrations: z.number().int().min(12).max(72).default(24),
  serrationDepth: positive.default(0.15),
}

export const wedgeLockWasherModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validateWedgeLockWasherProps)

export const wedgeLockWasherModelDefinitionSchema = z
  .object({ fn: z.literal("wedgelockwasher"), ...shape })
  .strict()
  .superRefine(validateWedgeLockWasherProps)

export type WedgeLockWasherModelPropsInput = z.input<
  typeof wedgeLockWasherModelPropsSchema
>
export type WedgeLockWasherModelProps = z.output<
  typeof wedgeLockWasherModelPropsSchema
>
export type WedgeLockWasherModelDefinition = z.output<
  typeof wedgeLockWasherModelDefinitionSchema
>
