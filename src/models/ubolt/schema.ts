import { z } from "zod"
import { positiveGearLengthSchema as positive } from "../../gear-parameter-schemas"
import { validateUBoltProps } from "./validate"

const shape = {
  spec: z.enum(["custom", "din3570"]).default("custom"),
  rodThreadDiameter: positive.default(6),
  legCenterSpan: positive.default(30),
  overallHeight: positive.default(50),
  crownBendRadius: positive.default(15),
  threadedLegLength: positive.default(20),
  legEndSymmetry: z.enum(["equal", "unequal"]).default("equal"),
  crownProfile: z.enum(["semicircle", "square"]).default("semicircle"),
}

export const uBoltModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validateUBoltProps)

export const uBoltModelDefinitionSchema = z
  .object({ fn: z.literal("ubolt"), ...shape })
  .strict()
  .superRefine(validateUBoltProps)

export type UBoltModelPropsInput = z.input<typeof uBoltModelPropsSchema>
export type UBoltModelProps = z.output<typeof uBoltModelPropsSchema>
export type UBoltModelDefinition = z.output<typeof uBoltModelDefinitionSchema>
