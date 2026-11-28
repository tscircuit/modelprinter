import { z } from "zod"
import { positiveGearLengthSchema as positive } from "../../gear-parameter-schemas"
import { validatePcbConnectorBraceProps } from "./validate"

const shape = {
  width: positive.default(25),
  depth: positive.default(18),
  height: positive.default(12),
  wallThickness: positive.default(3),
  saddleDiameter: positive.default(12),
  holes: z.number().int().min(2).max(4).default(2),
  mountHoleDiameter: positive.default(3),
  holePitch: positive.default(15),
}

export const pcbConnectorBraceModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validatePcbConnectorBraceProps)

export const pcbConnectorBraceModelDefinitionSchema = z
  .object({ fn: z.literal("pcbconnectorbrace"), ...shape })
  .strict()
  .superRefine(validatePcbConnectorBraceProps)

export type PcbConnectorBraceModelPropsInput = z.input<
  typeof pcbConnectorBraceModelPropsSchema
>
export type PcbConnectorBraceModelProps = z.output<
  typeof pcbConnectorBraceModelPropsSchema
>
export type PcbConnectorBraceModelDefinition = z.output<
  typeof pcbConnectorBraceModelDefinitionSchema
>
