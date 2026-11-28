import { z } from "zod"
import { positiveGearLengthSchema as positive } from "../../gear-parameter-schemas"
import { validateThreadedPipeElbowProps } from "./validate"

const shape = {
  nominalPipeSize: positive.default(6.35),
  bendAngle: z.number().gt(0).max(135).default(90),
  ends: z
    .tuple([z.enum(["female", "male"]), z.enum(["female", "male"])])
    .default(["female", "female"]),
  bodyOuterDiameter: positive.default(18),
  centerToEndLength: positive.default(20),
  flowBoreDiameter: positive.default(10),
  exteriorProfile: z.enum(["round", "banded", "forgedsquare"]).default("round"),
  threadStandard: z
    .enum(["asmeb1.20.1", "iso7", "bspp"])
    .default("asmeb1.20.1"),
}

export const threadedPipeElbowModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validateThreadedPipeElbowProps)

export const threadedPipeElbowModelDefinitionSchema = z
  .object({ fn: z.literal("threadedpipeelbow"), ...shape })
  .strict()
  .superRefine(validateThreadedPipeElbowProps)

export type ThreadedPipeElbowModelPropsInput = z.input<
  typeof threadedPipeElbowModelPropsSchema
>
export type ThreadedPipeElbowModelProps = z.output<
  typeof threadedPipeElbowModelPropsSchema
>
export type ThreadedPipeElbowModelDefinition = z.output<
  typeof threadedPipeElbowModelDefinitionSchema
>
