import { z } from "zod"
import { positiveGearLengthSchema as positive } from "../../gear-parameter-schemas"
import { validateCartonFlowTrackProps } from "./validate"

const shape = {
  length: positive.default(1200),
  width: positive.default(50),
  height: positive.default(35),
  wallThickness: positive.default(2),
  rollerDiameter: positive.default(28),
  rollerWidth: positive.default(40),
  axleDiameter: positive.default(6),
  rollerPitch: positive.default(40),
  rollers: z.number().int().min(2).max(120).default(30),
  endTabs: z.number().int().min(1).max(4).default(2),
  tabWidth: positive.default(20),
  holeDiameter: positive.default(6.6),
}

export const cartonFlowTrackModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validateCartonFlowTrackProps)

export const cartonFlowTrackModelDefinitionSchema = z
  .object({ fn: z.literal("cartonflowtrack"), ...shape })
  .strict()
  .superRefine(validateCartonFlowTrackProps)

export type CartonFlowTrackModelPropsInput = z.input<
  typeof cartonFlowTrackModelPropsSchema
>
export type CartonFlowTrackModelProps = z.output<
  typeof cartonFlowTrackModelPropsSchema
>
export type CartonFlowTrackModelDefinition = z.output<
  typeof cartonFlowTrackModelDefinitionSchema
>
