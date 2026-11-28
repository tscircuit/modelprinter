import { z } from "zod"
import { positiveGearLengthSchema as positive } from "../../gear-parameter-schemas"
import { validateChuckJawProps } from "./validate"

const shape = {
  length: positive.default(60),
  width: positive.default(25),
  height: positive.default(30),
  steps: z.number().int().min(1).max(6).default(3),
  stepHeight: positive.default(10),
  stepLength: positive.default(20),
  rackPitch: positive.default(2),
  rackDepth: positive.default(1),
  teeth: z.number().int().min(4).max(120).default(30),
  mounts: z.number().int().min(1).max(4).default(2),
  holeDiameter: positive.default(6.6),
  mountPitch: positive.default(30),
}

export const chuckJawModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validateChuckJawProps)

export const chuckJawModelDefinitionSchema = z
  .object({ fn: z.literal("chuckjaw"), ...shape })
  .strict()
  .superRefine(validateChuckJawProps)

export type ChuckJawModelPropsInput = z.input<typeof chuckJawModelPropsSchema>
export type ChuckJawModelProps = z.output<typeof chuckJawModelPropsSchema>
export type ChuckJawModelDefinition = z.output<
  typeof chuckJawModelDefinitionSchema
>
