import { z } from "zod"
import { positiveGearLengthSchema as positive } from "../../gear-parameter-schemas"
import { validateRackBeamConnectorProps } from "./validate"

const shape = {
  height: positive.default(200),
  width: positive.default(75),
  thickness: positive.default(4),
  hooks: z.number().int().min(2).max(8).default(3),
  hookPitch: positive.default(50),
  hookWidth: positive.default(7.5),
  hookDrop: positive.default(8),
  hookDepth: positive.default(12),
  throatGap: positive.default(3),
  beamHoles: z.number().int().min(1).max(6).default(2),
  holeDiameter: positive.default(9),
  beamHolePitch: positive.default(50),
}

export const rackBeamConnectorModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validateRackBeamConnectorProps)

export const rackBeamConnectorModelDefinitionSchema = z
  .object({ fn: z.literal("rackbeamconnector"), ...shape })
  .strict()
  .superRefine(validateRackBeamConnectorProps)

export type RackBeamConnectorModelPropsInput = z.input<
  typeof rackBeamConnectorModelPropsSchema
>
export type RackBeamConnectorModelProps = z.output<
  typeof rackBeamConnectorModelPropsSchema
>
export type RackBeamConnectorModelDefinition = z.output<
  typeof rackBeamConnectorModelDefinitionSchema
>
