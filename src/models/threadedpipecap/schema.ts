import { z } from "zod"
import { positiveGearLengthSchema as positive } from "../../gear-parameter-schemas"
import { validateThreadedPipeCapProps } from "./validate"

const shape = {
  nominalPipeSize: positive.default(6.35),
  overallHeight: positive.default(18),
  endGender: z.enum(["female"]).default("female"),
  bodyProfile: z.enum(["hex", "round", "octagon"]).default("hex"),
  hexAcrossFlats: positive.default(17),
  closedEndThickness: positive.default(4),
  threadStandard: z
    .enum(["asmeb1.20.1", "iso7", "bspp"])
    .default("asmeb1.20.1"),
}

export const threadedPipeCapModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validateThreadedPipeCapProps)

export const threadedPipeCapModelDefinitionSchema = z
  .object({ fn: z.literal("threadedpipecap"), ...shape })
  .strict()
  .superRefine(validateThreadedPipeCapProps)

export type ThreadedPipeCapModelPropsInput = z.input<
  typeof threadedPipeCapModelPropsSchema
>
export type ThreadedPipeCapModelProps = z.output<
  typeof threadedPipeCapModelPropsSchema
>
export type ThreadedPipeCapModelDefinition = z.output<
  typeof threadedPipeCapModelDefinitionSchema
>
