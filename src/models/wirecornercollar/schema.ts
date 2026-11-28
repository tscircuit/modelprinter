import { z } from "zod"
import { positiveGearLengthSchema as positive } from "../../gear-parameter-schemas"
import { validateWireCornerCollarProps } from "./validate"

const shape = {
  bottomInnerDiameter: positive.default(35),
  topInnerDiameter: positive.default(33),
  height: positive.default(30),
  wallThickness: positive.default(2),
  arms: z.number().int().min(1).max(4).default(2),
  armLength: positive.default(60),
  wireDiameter: positive.default(5),
  armAngle: z.number().gt(0).max(180).default(90),
  armZ: positive.default(15),
}

export const wireCornerCollarModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validateWireCornerCollarProps)

export const wireCornerCollarModelDefinitionSchema = z
  .object({ fn: z.literal("wirecornercollar"), ...shape })
  .strict()
  .superRefine(validateWireCornerCollarProps)

export type WireCornerCollarModelPropsInput = z.input<
  typeof wireCornerCollarModelPropsSchema
>
export type WireCornerCollarModelProps = z.output<
  typeof wireCornerCollarModelPropsSchema
>
export type WireCornerCollarModelDefinition = z.output<
  typeof wireCornerCollarModelDefinitionSchema
>
