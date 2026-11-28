import { z } from "zod"
import { positiveGearLengthSchema as positive } from "../../gear-parameter-schemas"
import { validateMagneticFixtureProps } from "./validate"

const shape = {
  length: positive.default(100),
  width: positive.default(60),
  height: positive.default(40),
  poleWidth: positive.default(5),
  poleGap: positive.default(5),
  mounts: z.number().int().min(2).max(8).default(4),
  holeDiameter: positive.default(6.6),
  pitchX: positive.default(80),
  pitchY: positive.default(40),
}

export const magneticFixtureModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validateMagneticFixtureProps)

export const magneticFixtureModelDefinitionSchema = z
  .object({ fn: z.literal("magneticfixture"), ...shape })
  .strict()
  .superRefine(validateMagneticFixtureProps)

export type MagneticFixtureModelPropsInput = z.input<
  typeof magneticFixtureModelPropsSchema
>
export type MagneticFixtureModelProps = z.output<
  typeof magneticFixtureModelPropsSchema
>
export type MagneticFixtureModelDefinition = z.output<
  typeof magneticFixtureModelDefinitionSchema
>
