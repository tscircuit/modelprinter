import { z } from "zod"
import { positiveGearLengthSchema as positive } from "../../gear-parameter-schemas"
import { validatePipeGroovedTeeProps } from "./validate"

const shape = {
  pipeOuterDiameter: positive.default(33.4),
  runSpan: positive.default(110),
  branchAngle: z.number().gt(0).max(120).default(90),
  grooveWidth: positive.default(4),
  grooveDiameter: positive.default(30),
  wallThickness: positive.default(2.6),
  customGrooved: z.boolean().default(true),
}

export const pipeGroovedTeeModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validatePipeGroovedTeeProps)

export const pipeGroovedTeeModelDefinitionSchema = z
  .object({ fn: z.literal("pipegroovedtee"), ...shape })
  .strict()
  .superRefine(validatePipeGroovedTeeProps)

export type PipeGroovedTeeModelPropsInput = z.input<
  typeof pipeGroovedTeeModelPropsSchema
>
export type PipeGroovedTeeModelProps = z.output<
  typeof pipeGroovedTeeModelPropsSchema
>
export type PipeGroovedTeeModelDefinition = z.output<
  typeof pipeGroovedTeeModelDefinitionSchema
>
