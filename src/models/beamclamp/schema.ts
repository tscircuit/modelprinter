import { z } from "zod"
import { positiveGearLengthSchema as positive } from "../../gear-parameter-schemas"
import { validateBeamClampProps } from "./validate"

const shape = {
  beamWidth: positive.default(100),
  beamFlangeThickness: positive.default(15),
  bodyWidth: positive.default(80),
  height: positive.default(120),
  jawThickness: positive.default(12),
  hookDepth: positive.default(20),
  adjusterDiameter: positive.default(16),
  eyeDiameter: positive.default(20),
}

export const beamClampModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validateBeamClampProps)

export const beamClampModelDefinitionSchema = z
  .object({ fn: z.literal("beamclamp"), ...shape })
  .strict()
  .superRefine(validateBeamClampProps)

export type BeamClampModelPropsInput = z.input<typeof beamClampModelPropsSchema>
export type BeamClampModelProps = z.output<typeof beamClampModelPropsSchema>
export type BeamClampModelDefinition = z.output<
  typeof beamClampModelDefinitionSchema
>
