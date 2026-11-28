import { z } from "zod"
import { positiveGearLengthSchema as positive } from "../../gear-parameter-schemas"
import { validateBeamCarriageProps } from "./validate"

const shape = {
  beamFlangeWidth: positive.default(100),
  beamFlangeThickness: positive.default(15),
  carriageWidth: positive.default(200),
  carriageHeight: positive.default(150),
  wheels: z.number().int().min(2).max(8).default(4),
  wheelDiameter: positive.default(60),
  wheelWidth: positive.default(25),
  axleDiameter: positive.default(12),
  wheelPitch: positive.default(100),
  loadEyeDiameter: positive.default(20),
}

export const beamCarriageModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validateBeamCarriageProps)

export const beamCarriageModelDefinitionSchema = z
  .object({ fn: z.literal("beamcarriage"), ...shape })
  .strict()
  .superRefine(validateBeamCarriageProps)

export type BeamCarriageModelPropsInput = z.input<
  typeof beamCarriageModelPropsSchema
>
export type BeamCarriageModelProps = z.output<
  typeof beamCarriageModelPropsSchema
>
export type BeamCarriageModelDefinition = z.output<
  typeof beamCarriageModelDefinitionSchema
>
