import { z } from "zod"
import { positiveGearLengthSchema as positive } from "../../gear-parameter-schemas"
import { validateRackCantileverArmProps } from "./validate"

const shape = {
  length: positive.default(600),
  rootWidth: positive.default(50),
  rootHeight: positive.default(100),
  tipHeight: positive.default(40),
  wallThickness: positive.default(3),
  tipStopHeight: positive.default(20),
  socketWidth: positive.default(90),
  socketDepth: positive.default(70),
  socketHeight: positive.default(150),
  holes: z.number().int().min(1).max(6).default(2),
  holeDiameter: positive.default(12),
  holePitch: positive.default(100),
}

export const rackCantileverArmModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validateRackCantileverArmProps)

export const rackCantileverArmModelDefinitionSchema = z
  .object({ fn: z.literal("rackcantileverarm"), ...shape })
  .strict()
  .superRefine(validateRackCantileverArmProps)

export type RackCantileverArmModelPropsInput = z.input<
  typeof rackCantileverArmModelPropsSchema
>
export type RackCantileverArmModelProps = z.output<
  typeof rackCantileverArmModelPropsSchema
>
export type RackCantileverArmModelDefinition = z.output<
  typeof rackCantileverArmModelDefinitionSchema
>
