import { z } from "zod"
import { positiveGearLengthSchema as positive } from "../../gear-parameter-schemas"
import { validateFoldedFinHeatsinkProps } from "./validate"

const shape = {
  width: positive.default(40),
  length: positive.default(50),
  baseThickness: positive.default(3),
  height: positive.default(20),
  finThickness: positive.default(0.3),
  foldPitch: positive.default(4),
  folds: z.number().int().min(2).max(60).default(10),
  holes: z.number().int().min(2).max(6).default(2),
  holeDiameter: positive.default(3),
  holePitch: positive.default(40),
  finLength: positive.default(34),
}

export const foldedFinHeatsinkModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validateFoldedFinHeatsinkProps)

export const foldedFinHeatsinkModelDefinitionSchema = z
  .object({ fn: z.literal("foldedfinheatsink"), ...shape })
  .strict()
  .superRefine(validateFoldedFinHeatsinkProps)

export type FoldedFinHeatsinkModelPropsInput = z.input<
  typeof foldedFinHeatsinkModelPropsSchema
>
export type FoldedFinHeatsinkModelProps = z.output<
  typeof foldedFinHeatsinkModelPropsSchema
>
export type FoldedFinHeatsinkModelDefinition = z.output<
  typeof foldedFinHeatsinkModelDefinitionSchema
>
