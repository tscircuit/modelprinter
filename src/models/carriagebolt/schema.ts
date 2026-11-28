import { z } from "zod"
import { positiveGearLengthSchema as positive } from "../../gear-parameter-schemas"
import { validateCarriageBoltProps } from "./validate"

const shape = {
  spec: z.enum(["custom", "din603", "iso8677"]).default("custom"),
  threadDiameter: positive.default(6),
  overallShankLength: positive.default(30),
  threadLength: positive.default(18),
  headStyle: z.enum(["round", "flat"]).default("round"),
  headOuterDiameter: positive.default(16),
  headHeight: positive.default(3),
  neckProfile: z.enum(["square", "ribbed", "finned"]).default("square"),
  neckAcrossFlats: positive.default(6),
  neckLength: positive.default(4),
  tipStyle: z.enum(["chamfer", "flat", "dog"]).default("chamfer"),
}

export const carriageBoltModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validateCarriageBoltProps)

export const carriageBoltModelDefinitionSchema = z
  .object({ fn: z.literal("carriagebolt"), ...shape })
  .strict()
  .superRefine(validateCarriageBoltProps)

export type CarriageBoltModelPropsInput = z.input<
  typeof carriageBoltModelPropsSchema
>
export type CarriageBoltModelProps = z.output<
  typeof carriageBoltModelPropsSchema
>
export type CarriageBoltModelDefinition = z.output<
  typeof carriageBoltModelDefinitionSchema
>
