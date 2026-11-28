import { z } from "zod"
import { positiveGearLengthSchema as positive } from "../../gear-parameter-schemas"
import { validateDiaphragmValveProps } from "./validate"

const shape = {
  boreDiameter: positive.default(25),
  bodyLength: positive.default(120),
  handwheelDiameter: positive.default(70),
  spigotOuterDiameter: positive.default(28),
  bonnetWidth: positive.default(80),
  overallHeight: positive.default(100),
  weirBody: z.boolean().default(true),
  inlineMount: z.boolean().default(true),
}

export const diaphragmValveModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validateDiaphragmValveProps)

export const diaphragmValveModelDefinitionSchema = z
  .object({ fn: z.literal("diaphragmvalve"), ...shape })
  .strict()
  .superRefine(validateDiaphragmValveProps)

export type DiaphragmValveModelPropsInput = z.input<
  typeof diaphragmValveModelPropsSchema
>
export type DiaphragmValveModelProps = z.output<
  typeof diaphragmValveModelPropsSchema
>
export type DiaphragmValveModelDefinition = z.output<
  typeof diaphragmValveModelDefinitionSchema
>
