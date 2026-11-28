import { z } from "zod"
import { positiveGearLengthSchema as positive } from "../../gear-parameter-schemas"
import { validateThreadedPipeTeeProps } from "./validate"

const shape = {
  nominalPipeSize: positive.default(6.35),
  runSpan: positive.default(45),
  ends: z
    .tuple([
      z.enum(["female", "male"]),
      z.enum(["female", "male"]),
      z.enum(["female", "male"]),
    ])
    .default(["female", "female", "female"]),
  branchAngle: z.number().gt(0).max(135).default(90),
  bodyOuterDiameter: positive.default(18),
  flowBoreDiameter: positive.default(10),
  threadStandard: z
    .enum(["asmeb1.20.1", "iso7", "bspp"])
    .default("asmeb1.20.1"),
}

export const threadedPipeTeeModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validateThreadedPipeTeeProps)

export const threadedPipeTeeModelDefinitionSchema = z
  .object({ fn: z.literal("threadedpipetee"), ...shape })
  .strict()
  .superRefine(validateThreadedPipeTeeProps)

export type ThreadedPipeTeeModelPropsInput = z.input<
  typeof threadedPipeTeeModelPropsSchema
>
export type ThreadedPipeTeeModelProps = z.output<
  typeof threadedPipeTeeModelPropsSchema
>
export type ThreadedPipeTeeModelDefinition = z.output<
  typeof threadedPipeTeeModelDefinitionSchema
>
