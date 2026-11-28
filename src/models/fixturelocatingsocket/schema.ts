import { z } from "zod"
import { positiveGearLengthSchema as positive } from "../../gear-parameter-schemas"
import { validateFixtureLocatingSocketProps } from "./validate"

const shape = {
  baseWidth: positive.default(40),
  baseLength: positive.default(40),
  height: positive.default(25),
  entryDiameter: positive.default(20),
  socketDepth: positive.default(15),
  includedAngle: z.number().gt(0).max(120).default(60),
  holes: z.number().int().min(2).max(4).default(2),
  holeDiameter: positive.default(5.5),
  holePitch: positive.default(30),
}

export const fixtureLocatingSocketModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validateFixtureLocatingSocketProps)

export const fixtureLocatingSocketModelDefinitionSchema = z
  .object({ fn: z.literal("fixturelocatingsocket"), ...shape })
  .strict()
  .superRefine(validateFixtureLocatingSocketProps)

export type FixtureLocatingSocketModelPropsInput = z.input<
  typeof fixtureLocatingSocketModelPropsSchema
>
export type FixtureLocatingSocketModelProps = z.output<
  typeof fixtureLocatingSocketModelPropsSchema
>
export type FixtureLocatingSocketModelDefinition = z.output<
  typeof fixtureLocatingSocketModelDefinitionSchema
>
