import { z } from "zod"
import { positiveGearLengthSchema as positive } from "../../gear-parameter-schemas"
import { validatePipeReducerBushingProps } from "./validate"

const shape = {
  outerNominalPipeSize: positive.default(12.7),
  innerNominalPipeSize: positive.default(6.35),
  outerEndGender: z.enum(["male", "female"]).default("male"),
  innerEndGender: z.enum(["female", "male"]).default("female"),
  bodyProfile: z.enum(["hex", "round"]).default("hex"),
  hexAcrossFlats: positive.default(22),
  overallHeight: positive.default(18),
  threadStandard: z
    .enum(["asmeb1.20.1", "iso7", "bspp"])
    .default("asmeb1.20.1"),
}

export const pipeReducerBushingModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validatePipeReducerBushingProps)

export const pipeReducerBushingModelDefinitionSchema = z
  .object({ fn: z.literal("pipereducerbushing"), ...shape })
  .strict()
  .superRefine(validatePipeReducerBushingProps)

export type PipeReducerBushingModelPropsInput = z.input<
  typeof pipeReducerBushingModelPropsSchema
>
export type PipeReducerBushingModelProps = z.output<
  typeof pipeReducerBushingModelPropsSchema
>
export type PipeReducerBushingModelDefinition = z.output<
  typeof pipeReducerBushingModelDefinitionSchema
>
