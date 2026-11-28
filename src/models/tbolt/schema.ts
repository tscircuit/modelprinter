import { z } from "zod"
import { positiveGearLengthSchema as positive } from "../../gear-parameter-schemas"
import { validateTBoltProps } from "./validate"

const shape = {
  spec: z.enum(["custom", "din787"]).default("custom"),
  threadDiameter: positive.default(6),
  studLength: positive.default(25),
  threadCoverage: z.enum(["full", "partial"]).default("full"),
  headProfile: z
    .enum(["rectangular", "hammer", "rhombus"])
    .default("rectangular"),
  headWidth: positive.default(16),
  headLength: positive.default(10),
  headHeight: positive.default(3),
  neckWidth: positive.default(6),
  neckHeight: positive.default(3),
}

export const tBoltModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validateTBoltProps)

export const tBoltModelDefinitionSchema = z
  .object({ fn: z.literal("tbolt"), ...shape })
  .strict()
  .superRefine(validateTBoltProps)

export type TBoltModelPropsInput = z.input<typeof tBoltModelPropsSchema>
export type TBoltModelProps = z.output<typeof tBoltModelPropsSchema>
export type TBoltModelDefinition = z.output<typeof tBoltModelDefinitionSchema>
