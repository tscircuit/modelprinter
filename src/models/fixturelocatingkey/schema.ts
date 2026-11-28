import { z } from "zod"
import { positiveGearLengthSchema as positive } from "../../gear-parameter-schemas"
import { validateFixtureLocatingKeyProps } from "./validate"

const shape = {
  length: positive.default(40),
  width: positive.default(12),
  height: positive.default(15),
  stepHeight: positive.default(5),
  stepWidth: positive.default(8),
  holes: z.number().int().min(1).max(4).default(2),
  holeDiameter: positive.default(4.5),
  holePitch: positive.default(25),
  counterboreDiameter: positive.default(8),
  counterboreDepth: positive.default(4),
}

export const fixtureLocatingKeyModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validateFixtureLocatingKeyProps)

export const fixtureLocatingKeyModelDefinitionSchema = z
  .object({ fn: z.literal("fixturelocatingkey"), ...shape })
  .strict()
  .superRefine(validateFixtureLocatingKeyProps)

export type FixtureLocatingKeyModelPropsInput = z.input<
  typeof fixtureLocatingKeyModelPropsSchema
>
export type FixtureLocatingKeyModelProps = z.output<
  typeof fixtureLocatingKeyModelPropsSchema
>
export type FixtureLocatingKeyModelDefinition = z.output<
  typeof fixtureLocatingKeyModelDefinitionSchema
>
