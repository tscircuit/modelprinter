import { z } from "zod"
import { positiveGearLengthSchema as positive } from "../../gear-parameter-schemas"
import { validateDieHolderBlockProps } from "./validate"

const shape = {
  width: positive.default(60),
  height: positive.default(50),
  length: positive.default(80),
  dieSeatDiameter: positive.default(25),
  dieSeatDepth: positive.default(10),
  backBoreDiameter: positive.default(12),
  retainers: z.number().int().min(1).max(6).default(3),
  retainerThread: positive.default(4),
  driveKeyWidth: positive.default(4),
  driveKeyDepth: positive.default(2),
  mounts: z.number().int().min(2).max(8).default(4),
  mountHoleDiameter: positive.default(6.6),
  mountPitchX: positive.default(60),
  mountPitchY: positive.default(40),
}

export const dieHolderBlockModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validateDieHolderBlockProps)

export const dieHolderBlockModelDefinitionSchema = z
  .object({ fn: z.literal("dieholderblock"), ...shape })
  .strict()
  .superRefine(validateDieHolderBlockProps)

export type DieHolderBlockModelPropsInput = z.input<
  typeof dieHolderBlockModelPropsSchema
>
export type DieHolderBlockModelProps = z.output<
  typeof dieHolderBlockModelPropsSchema
>
export type DieHolderBlockModelDefinition = z.output<
  typeof dieHolderBlockModelDefinitionSchema
>
