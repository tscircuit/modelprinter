import { z } from "zod"
import { positiveGearLengthSchema as positive } from "../../gear-parameter-schemas"
import { validateToolholderWedgeProps } from "./validate"

const shape = {
  length: positive.default(50),
  width: positive.default(25),
  height: positive.default(20),
  tipThickness: positive.default(9.4),
  wedgeAngle: z.number().gt(0).max(45).default(12),
  holes: z.number().int().min(1).max(4).default(2),
  holeDiameter: positive.default(6.6),
  holePitch: positive.default(30),
  captiveCounterboreDiameter: positive.default(10),
  captiveCounterboreDepth: positive.default(5),
}

export const toolholderWedgeModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validateToolholderWedgeProps)

export const toolholderWedgeModelDefinitionSchema = z
  .object({ fn: z.literal("toolholderwedge"), ...shape })
  .strict()
  .superRefine(validateToolholderWedgeProps)

export type ToolholderWedgeModelPropsInput = z.input<
  typeof toolholderWedgeModelPropsSchema
>
export type ToolholderWedgeModelProps = z.output<
  typeof toolholderWedgeModelPropsSchema
>
export type ToolholderWedgeModelDefinition = z.output<
  typeof toolholderWedgeModelDefinitionSchema
>
