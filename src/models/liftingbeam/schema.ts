import { z } from "zod"
import { positiveGearLengthSchema as positive } from "../../gear-parameter-schemas"
import { validateLiftingBeamProps } from "./validate"

const shape = {
  span: positive.default(1000),
  beamHeight: positive.default(150),
  beamWidth: positive.default(60),
  webThickness: positive.default(8),
  flangeThickness: positive.default(10),
  upperHoleDiameter: positive.default(25),
  lowerHoles: z.number().int().min(2).max(6).default(2),
  lowerHoleDiameter: positive.default(25),
  lowerPitch: positive.default(900),
  lugThickness: positive.default(15),
  lugHeight: positive.default(60),
}

export const liftingBeamModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validateLiftingBeamProps)

export const liftingBeamModelDefinitionSchema = z
  .object({ fn: z.literal("liftingbeam"), ...shape })
  .strict()
  .superRefine(validateLiftingBeamProps)

export type LiftingBeamModelPropsInput = z.input<
  typeof liftingBeamModelPropsSchema
>
export type LiftingBeamModelProps = z.output<typeof liftingBeamModelPropsSchema>
export type LiftingBeamModelDefinition = z.output<
  typeof liftingBeamModelDefinitionSchema
>
