import { z } from "zod"
import { positiveGearLengthSchema as positive } from "../../gear-parameter-schemas"
import { validateRackRowSpacerProps } from "./validate"

const shape = {
  length: positive.default(300),
  width: positive.default(80),
  height: positive.default(100),
  thickness: positive.default(3),
  saddleInnerWidth: positive.default(90),
  saddleDepth: positive.default(70),
  endHoles: z.number().int().min(2).max(8).default(4),
  holeDiameter: positive.default(9),
  pitchX: positive.default(50),
  pitchZ: positive.default(50),
}

export const rackRowSpacerModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validateRackRowSpacerProps)

export const rackRowSpacerModelDefinitionSchema = z
  .object({ fn: z.literal("rackrowspacer"), ...shape })
  .strict()
  .superRefine(validateRackRowSpacerProps)

export type RackRowSpacerModelPropsInput = z.input<
  typeof rackRowSpacerModelPropsSchema
>
export type RackRowSpacerModelProps = z.output<
  typeof rackRowSpacerModelPropsSchema
>
export type RackRowSpacerModelDefinition = z.output<
  typeof rackRowSpacerModelDefinitionSchema
>
