import { z } from "zod"
import { positiveGearLengthSchema as positive } from "../../gear-parameter-schemas"
import { validateClampBridgeProps } from "./validate"

const shape = {
  span: positive.default(100),
  width: positive.default(25),
  height: positive.default(30),
  webThickness: positive.default(10),
  footLength: positive.default(20),
  footHeight: positive.default(10),
  boreDiameter: positive.default(10),
  borePosition: positive.default(50),
}

export const clampBridgeModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validateClampBridgeProps)

export const clampBridgeModelDefinitionSchema = z
  .object({ fn: z.literal("clampbridge"), ...shape })
  .strict()
  .superRefine(validateClampBridgeProps)

export type ClampBridgeModelPropsInput = z.input<
  typeof clampBridgeModelPropsSchema
>
export type ClampBridgeModelProps = z.output<typeof clampBridgeModelPropsSchema>
export type ClampBridgeModelDefinition = z.output<
  typeof clampBridgeModelDefinitionSchema
>
