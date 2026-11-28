import { z } from "zod"
import { positiveGearLengthSchema as positive } from "../../gear-parameter-schemas"
import { validateModularFixtureRailProps } from "./validate"

const shape = {
  length: positive.default(200),
  width: positive.default(30),
  height: positive.default(20),
  toothPitch: positive.default(10),
  toothDepth: positive.default(3),
  toothAngle: z.number().gt(0).max(120).default(60),
  holes: z.number().int().min(2).max(24).default(4),
  holeDiameter: positive.default(6.6),
  holePitch: positive.default(50),
  endMargin: positive.default(25),
}

export const modularFixtureRailModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validateModularFixtureRailProps)

export const modularFixtureRailModelDefinitionSchema = z
  .object({ fn: z.literal("modularfixturerail"), ...shape })
  .strict()
  .superRefine(validateModularFixtureRailProps)

export type ModularFixtureRailModelPropsInput = z.input<
  typeof modularFixtureRailModelPropsSchema
>
export type ModularFixtureRailModelProps = z.output<
  typeof modularFixtureRailModelPropsSchema
>
export type ModularFixtureRailModelDefinition = z.output<
  typeof modularFixtureRailModelDefinitionSchema
>
