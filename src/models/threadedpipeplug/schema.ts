import { z } from "zod"
import { positiveGearLengthSchema as positive } from "../../gear-parameter-schemas"
import { validateThreadedPipePlugProps } from "./validate"

const shape = {
  nominalPipeSize: positive.default(6.35),
  overallHeight: positive.default(18),
  endGender: z.enum(["male"]).default("male"),
  headProfile: z
    .enum(["hexhead", "squarehead", "hexsocket"])
    .default("hexhead"),
  hexAcrossFlats: positive.default(17),
  headHeight: positive.default(6),
  threadStandard: z
    .enum(["asmeb1.20.1", "iso7", "bspp"])
    .default("asmeb1.20.1"),
}

export const threadedPipePlugModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validateThreadedPipePlugProps)

export const threadedPipePlugModelDefinitionSchema = z
  .object({ fn: z.literal("threadedpipeplug"), ...shape })
  .strict()
  .superRefine(validateThreadedPipePlugProps)

export type ThreadedPipePlugModelPropsInput = z.input<
  typeof threadedPipePlugModelPropsSchema
>
export type ThreadedPipePlugModelProps = z.output<
  typeof threadedPipePlugModelPropsSchema
>
export type ThreadedPipePlugModelDefinition = z.output<
  typeof threadedPipePlugModelDefinitionSchema
>
