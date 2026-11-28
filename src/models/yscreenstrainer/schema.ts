import { z } from "zod"
import { positiveGearLengthSchema as positive } from "../../gear-parameter-schemas"
import { validateYScreenStrainerProps } from "./validate"

const shape = {
  nominalPipeSize: positive.default(12.7),
  faceToFaceLength: positive.default(90),
  ends: z
    .tuple([z.enum(["female", "flanged"]), z.enum(["female", "flanged"])])
    .default(["female", "female"]),
  pocketBranchAngle: z.number().gt(0).max(75).default(45),
  screenPocketOuterDiameter: positive.default(30),
  screenPocketLength: positive.default(50),
  cleanoutCapStyle: z.enum(["hex", "bolted", "plugged"]).default("hex"),
  cleanoutHexAcrossFlats: positive.default(25),
  threadStandard: z
    .enum(["asmeb1.20.1", "iso7", "bspp"])
    .default("asmeb1.20.1"),
}

export const yScreenStrainerModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validateYScreenStrainerProps)

export const yScreenStrainerModelDefinitionSchema = z
  .object({ fn: z.literal("yscreenstrainer"), ...shape })
  .strict()
  .superRefine(validateYScreenStrainerProps)

export type YScreenStrainerModelPropsInput = z.input<
  typeof yScreenStrainerModelPropsSchema
>
export type YScreenStrainerModelProps = z.output<
  typeof yScreenStrainerModelPropsSchema
>
export type YScreenStrainerModelDefinition = z.output<
  typeof yScreenStrainerModelDefinitionSchema
>
