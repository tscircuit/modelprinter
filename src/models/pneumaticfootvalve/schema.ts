import { z } from "zod"
import { positiveGearLengthSchema as positive } from "../../gear-parameter-schemas"
import { validatePneumaticFootValveProps } from "./validate"

const shape = {
  portBore: positive.default(11),
  length: positive.default(180),
  width: positive.default(80),
  height: positive.default(45),
  mountHoles: z.number().int().min(2).max(6).default(4),
  holePitchX: positive.default(140),
  holePitchY: positive.default(50),
  mountHoleDiameter: positive.default(5),
  singleHingedPedal: z.boolean().default(true),
  rearPortRow: z.boolean().default(true),
}

export const pneumaticFootValveModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validatePneumaticFootValveProps)

export const pneumaticFootValveModelDefinitionSchema = z
  .object({ fn: z.literal("pneumaticfootvalve"), ...shape })
  .strict()
  .superRefine(validatePneumaticFootValveProps)

export type PneumaticFootValveModelPropsInput = z.input<
  typeof pneumaticFootValveModelPropsSchema
>
export type PneumaticFootValveModelProps = z.output<
  typeof pneumaticFootValveModelPropsSchema
>
export type PneumaticFootValveModelDefinition = z.output<
  typeof pneumaticFootValveModelDefinitionSchema
>
