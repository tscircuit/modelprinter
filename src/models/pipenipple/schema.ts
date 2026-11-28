import { z } from "zod"
import { positiveGearLengthSchema as positive } from "../../gear-parameter-schemas"
import { validatePipeNippleProps } from "./validate"

const shape = {
  nominalPipeSize: positive.default(6.35),
  overallLength: positive.default(40),
  ends: z
    .tuple([z.enum(["male", "grooved"]), z.enum(["male", "grooved"])])
    .default(["male", "male"]),
  outerDiameter: positive.default(13.7),
  innerDiameter: positive.default(9.2),
  barrelProfile: z.enum(["straight", "hexcenter", "close"]).default("straight"),
  threadStandard: z
    .enum(["asmeb1.20.1", "iso7", "bspp"])
    .default("asmeb1.20.1"),
}

export const pipeNippleModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validatePipeNippleProps)

export const pipeNippleModelDefinitionSchema = z
  .object({ fn: z.literal("pipenipple"), ...shape })
  .strict()
  .superRefine(validatePipeNippleProps)

export type PipeNippleModelPropsInput = z.input<
  typeof pipeNippleModelPropsSchema
>
export type PipeNippleModelProps = z.output<typeof pipeNippleModelPropsSchema>
export type PipeNippleModelDefinition = z.output<
  typeof pipeNippleModelDefinitionSchema
>
