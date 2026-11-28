import { z } from "zod"
import { positiveGearLengthSchema as positive } from "../../gear-parameter-schemas"
import { validatePipeFlangeProps } from "./validate"

const shape = {
  nominalPipeSize: positive.default(12.7),
  outerDiameter: positive.default(95),
  flangeThickness: positive.default(12),
  boltCircleDiameter: positive.default(65),
  holes: z.number().int().min(2).max(24).default(4),
  endConnection: z.enum(["female", "slipon", "weldneck"]).default("female"),
  sealingFace: z.enum(["flat", "raised", "rtj"]).default("flat"),
  boltHoleDiameter: positive.default(9),
  boreAlignment: z.enum(["onaxis", "eccentric"]).default("onaxis"),
  plateProfile: z.enum(["roundplate", "oval", "square"]).default("roundplate"),
  threadStandard: z
    .enum(["asmeb1.20.1", "iso7", "bspp"])
    .default("asmeb1.20.1"),
  boltPattern: z.enum(["equallyspaced", "straddle"]).default("equallyspaced"),
}

export const pipeFlangeModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validatePipeFlangeProps)

export const pipeFlangeModelDefinitionSchema = z
  .object({ fn: z.literal("pipeflange"), ...shape })
  .strict()
  .superRefine(validatePipeFlangeProps)

export type PipeFlangeModelPropsInput = z.input<
  typeof pipeFlangeModelPropsSchema
>
export type PipeFlangeModelProps = z.output<typeof pipeFlangeModelPropsSchema>
export type PipeFlangeModelDefinition = z.output<
  typeof pipeFlangeModelDefinitionSchema
>
