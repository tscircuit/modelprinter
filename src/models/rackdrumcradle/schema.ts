import { z } from "zod"
import { positiveGearLengthSchema as positive } from "../../gear-parameter-schemas"
import { validateRackDrumCradleProps } from "./validate"

const shape = {
  span: positive.default(600),
  depth: positive.default(400),
  arcRadius: positive.default(250),
  arcAngle: z.number().gt(0).max(180).default(120),
  stockWidth: positive.default(40),
  stockThickness: positive.default(6),
  saddleWidth: positive.default(50),
  saddleDepth: positive.default(20),
  saddleLength: positive.default(40),
  holes: z.number().int().min(2).max(8).default(4),
  holeDiameter: positive.default(9),
}

export const rackDrumCradleModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validateRackDrumCradleProps)

export const rackDrumCradleModelDefinitionSchema = z
  .object({ fn: z.literal("rackdrumcradle"), ...shape })
  .strict()
  .superRefine(validateRackDrumCradleProps)

export type RackDrumCradleModelPropsInput = z.input<
  typeof rackDrumCradleModelPropsSchema
>
export type RackDrumCradleModelProps = z.output<
  typeof rackDrumCradleModelPropsSchema
>
export type RackDrumCradleModelDefinition = z.output<
  typeof rackDrumCradleModelDefinitionSchema
>
