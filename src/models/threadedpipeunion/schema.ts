import { z } from "zod"
import { positiveGearLengthSchema as positive } from "../../gear-parameter-schemas"
import { validateThreadedPipeUnionProps } from "./validate"

const shape = {
  nominalPipeSize: positive.default(6.35),
  overallLength: positive.default(45),
  ends: z
    .tuple([z.enum(["female", "male"]), z.enum(["female", "male"])])
    .default(["female", "female"]),
  couplingProfile: z.enum(["hexnut", "octnut", "lugnut"]).default("hexnut"),
  unionNutAcrossFlats: positive.default(22),
  unionNutLength: positive.default(15),
  tailpieceOuterDiameter: positive.default(18),
  flowBoreDiameter: positive.default(10),
  threadStandard: z
    .enum(["asmeb1.20.1", "iso7", "bspp"])
    .default("asmeb1.20.1"),
}

export const threadedPipeUnionModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validateThreadedPipeUnionProps)

export const threadedPipeUnionModelDefinitionSchema = z
  .object({ fn: z.literal("threadedpipeunion"), ...shape })
  .strict()
  .superRefine(validateThreadedPipeUnionProps)

export type ThreadedPipeUnionModelPropsInput = z.input<
  typeof threadedPipeUnionModelPropsSchema
>
export type ThreadedPipeUnionModelProps = z.output<
  typeof threadedPipeUnionModelPropsSchema
>
export type ThreadedPipeUnionModelDefinition = z.output<
  typeof threadedPipeUnionModelDefinitionSchema
>
