import { z } from "zod"
import {
  nonnegativeGearLengthSchema as nonneg,
  positiveGearLengthSchema as positive,
} from "../../gear-parameter-schemas"
import { validateSquareTubeProps } from "./validate"

const shape = {
  outerWidth: positive.default(25),
  wallThickness: positive.default(2),
  length: positive.default(200),
  outerCornerRadius: nonneg.default(4),
  innerCornerRadius: nonneg.default(2),
}

export const squareTubeModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validateSquareTubeProps)

export const squareTubeModelDefinitionSchema = z
  .object({ fn: z.literal("squaretube"), ...shape })
  .strict()
  .superRefine(validateSquareTubeProps)

export type SquareTubeModelPropsInput = z.input<
  typeof squareTubeModelPropsSchema
>
export type SquareTubeModelProps = z.output<typeof squareTubeModelPropsSchema>
export type SquareTubeModelDefinition = z.output<
  typeof squareTubeModelDefinitionSchema
>
