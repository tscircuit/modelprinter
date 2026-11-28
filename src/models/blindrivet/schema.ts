import { z } from "zod"
import { positiveGearLengthSchema as positive } from "../../gear-parameter-schemas"
import { validateBlindRivetProps } from "./validate"

const shape = {
  spec: z.enum(["custom", "iso15977"]).default("custom"),
  shankDiameter: positive.default(3.2),
  sleeveLength: positive.default(10),
  headStyle: z.enum(["flat", "dome", "countersunk"]).default("flat"),
  headOuterDiameter: positive.default(6.4),
  headHeight: positive.default(1),
  mandrelStemDiameter: positive.default(1.8),
  mandrelExposedLength: positive.default(20),
  mandrelHeadOuterDiameter: positive.default(3.8),
  endStyle: z.enum(["open", "closed"]).default("open"),
  installedState: z.enum(["unset", "set"]).default("unset"),
}

export const blindRivetModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validateBlindRivetProps)

export const blindRivetModelDefinitionSchema = z
  .object({ fn: z.literal("blindrivet"), ...shape })
  .strict()
  .superRefine(validateBlindRivetProps)

export type BlindRivetModelPropsInput = z.input<
  typeof blindRivetModelPropsSchema
>
export type BlindRivetModelProps = z.output<typeof blindRivetModelPropsSchema>
export type BlindRivetModelDefinition = z.output<
  typeof blindRivetModelDefinitionSchema
>
