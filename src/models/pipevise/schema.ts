import { z } from "zod"
import { positiveGearLengthSchema as positive } from "../../gear-parameter-schemas"
import { validatePipeViseProps } from "./validate"

const shape = {
  pipeCapacity: positive.default(50),
  jawVAngle: z.number().gt(0).max(150).default(90),
  jawWidth: positive.default(25),
  baseWidth: positive.default(100),
  baseLength: positive.default(120),
  height: positive.default(150),
  mounts: z.number().int().min(2).max(8).default(4),
  holeDiameter: positive.default(8.5),
  pitchX: positive.default(70),
  pitchY: positive.default(90),
}

export const pipeViseModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validatePipeViseProps)

export const pipeViseModelDefinitionSchema = z
  .object({ fn: z.literal("pipevise"), ...shape })
  .strict()
  .superRefine(validatePipeViseProps)

export type PipeViseModelPropsInput = z.input<typeof pipeViseModelPropsSchema>
export type PipeViseModelProps = z.output<typeof pipeViseModelPropsSchema>
export type PipeViseModelDefinition = z.output<
  typeof pipeViseModelDefinitionSchema
>
