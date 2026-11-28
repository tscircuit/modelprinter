import { z } from "zod"
import { positiveGearLengthSchema as positive } from "../../gear-parameter-schemas"
import { validateThreadedPipeCouplingProps } from "./validate"

const shape = {
  nominalPipeSize: positive.default(6.35),
  overallLength: positive.default(30),
  ends: z
    .tuple([z.enum(["female"]), z.enum(["female"])])
    .default(["female", "female"]),
  exteriorProfile: z.enum(["round", "hex", "banded"]).default("round"),
  outerDiameter: positive.default(20),
  boreDiameter: positive.default(10),
  threadStandard: z
    .enum(["asmeb1.20.1", "iso7", "bspp"])
    .default("asmeb1.20.1"),
}

export const threadedPipeCouplingModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validateThreadedPipeCouplingProps)

export const threadedPipeCouplingModelDefinitionSchema = z
  .object({ fn: z.literal("threadedpipecoupling"), ...shape })
  .strict()
  .superRefine(validateThreadedPipeCouplingProps)

export type ThreadedPipeCouplingModelPropsInput = z.input<
  typeof threadedPipeCouplingModelPropsSchema
>
export type ThreadedPipeCouplingModelProps = z.output<
  typeof threadedPipeCouplingModelPropsSchema
>
export type ThreadedPipeCouplingModelDefinition = z.output<
  typeof threadedPipeCouplingModelDefinitionSchema
>
