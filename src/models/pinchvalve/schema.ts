import { z } from "zod"
import { positiveGearLengthSchema as positive } from "../../gear-parameter-schemas"
import { validatePinchValveProps } from "./validate"

const shape = {
  hoseOuterDiameter: positive.default(16),
  length: positive.default(70),
  width: positive.default(40),
  bodyHeight: positive.default(60),
  tubeChannelDiameter: positive.default(18),
  mountHoles: z.number().int().min(2).max(4).default(2),
  holePitch: positive.default(50),
  mountHoleDiameter: positive.default(5),
  knobOuterDiameter: positive.default(25),
  screwPlunger: z.boolean().default(true),
}

export const pinchValveModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validatePinchValveProps)

export const pinchValveModelDefinitionSchema = z
  .object({ fn: z.literal("pinchvalve"), ...shape })
  .strict()
  .superRefine(validatePinchValveProps)

export type PinchValveModelPropsInput = z.input<
  typeof pinchValveModelPropsSchema
>
export type PinchValveModelProps = z.output<typeof pinchValveModelPropsSchema>
export type PinchValveModelDefinition = z.output<
  typeof pinchValveModelDefinitionSchema
>
