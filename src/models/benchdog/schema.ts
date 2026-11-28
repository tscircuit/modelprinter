import { z } from "zod"
import { positiveGearLengthSchema as positive } from "../../gear-parameter-schemas"
import { validateBenchDogProps } from "./validate"

const shape = {
  stemDiameter: positive.default(19),
  stemLength: positive.default(60),
  headWidth: positive.default(30),
  headThickness: positive.default(15),
  headHeight: positive.default(20),
  flatDepth: positive.default(4),
}

export const benchDogModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validateBenchDogProps)

export const benchDogModelDefinitionSchema = z
  .object({ fn: z.literal("benchdog"), ...shape })
  .strict()
  .superRefine(validateBenchDogProps)

export type BenchDogModelPropsInput = z.input<typeof benchDogModelPropsSchema>
export type BenchDogModelProps = z.output<typeof benchDogModelPropsSchema>
export type BenchDogModelDefinition = z.output<
  typeof benchDogModelDefinitionSchema
>
