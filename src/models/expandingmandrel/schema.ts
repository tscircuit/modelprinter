import { z } from "zod"
import { positiveGearLengthSchema as positive } from "../../gear-parameter-schemas"
import { validateExpandingMandrelProps } from "./validate"

const shape = {
  shankDiameter: positive.default(20),
  shankLength: positive.default(40),
  length: positive.default(120),
  gripOuterDiameter: positive.default(30),
  gripLength: positive.default(40),
  segments: z.number().int().min(3).max(12).default(6),
  slotWidth: positive.default(1),
  coneHalfAngle: z.number().gt(0).max(45).default(12),
  coneLength: positive.default(30),
  drawThreadDiameter: positive.default(8),
}

export const expandingMandrelModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validateExpandingMandrelProps)

export const expandingMandrelModelDefinitionSchema = z
  .object({ fn: z.literal("expandingmandrel"), ...shape })
  .strict()
  .superRefine(validateExpandingMandrelProps)

export type ExpandingMandrelModelPropsInput = z.input<
  typeof expandingMandrelModelPropsSchema
>
export type ExpandingMandrelModelProps = z.output<
  typeof expandingMandrelModelPropsSchema
>
export type ExpandingMandrelModelDefinition = z.output<
  typeof expandingMandrelModelDefinitionSchema
>
