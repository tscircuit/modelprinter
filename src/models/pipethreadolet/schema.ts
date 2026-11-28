import { z } from "zod"
import { positiveGearLengthSchema as positive } from "../../gear-parameter-schemas"
import { validatePipeThreadoletProps } from "./validate"

const shape = {
  runPipeOuterDiameter: positive.default(60.3),
  outletBore: positive.default(11),
  height: positive.default(25),
  baseWidth: positive.default(35),
  baseLength: positive.default(45),
  saddleBoss: z.boolean().default(true),
  femaleOutlet: z.boolean().default(true),
}

export const pipeThreadoletModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validatePipeThreadoletProps)

export const pipeThreadoletModelDefinitionSchema = z
  .object({ fn: z.literal("pipethreadolet"), ...shape })
  .strict()
  .superRefine(validatePipeThreadoletProps)

export type PipeThreadoletModelPropsInput = z.input<
  typeof pipeThreadoletModelPropsSchema
>
export type PipeThreadoletModelProps = z.output<
  typeof pipeThreadoletModelPropsSchema
>
export type PipeThreadoletModelDefinition = z.output<
  typeof pipeThreadoletModelDefinitionSchema
>
