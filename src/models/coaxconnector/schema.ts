import { z } from "zod"
import { positiveGearLengthSchema as positive } from "../../gear-parameter-schemas"
import { validateCoaxConnectorProps } from "./validate"

const shape = {
  barrelOuterDiameter: positive.default(6.35),
  overallLength: positive.default(20),
  hexAcrossFlats: positive.default(8),
  hexHeight: positive.default(4),
  solderTailDiameter: positive.default(2),
  solderTailLength: positive.default(4),
  panelMount: z.boolean().default(true),
  solderCup: z.boolean().default(true),
}

export const coaxConnectorModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validateCoaxConnectorProps)

export const coaxConnectorModelDefinitionSchema = z
  .object({ fn: z.literal("coaxconnector"), ...shape })
  .strict()
  .superRefine(validateCoaxConnectorProps)

export type CoaxConnectorModelPropsInput = z.input<
  typeof coaxConnectorModelPropsSchema
>
export type CoaxConnectorModelProps = z.output<
  typeof coaxConnectorModelPropsSchema
>
export type CoaxConnectorModelDefinition = z.output<
  typeof coaxConnectorModelDefinitionSchema
>
