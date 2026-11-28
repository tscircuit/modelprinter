import { z } from "zod"
import { positiveGearLengthSchema as positive } from "../../gear-parameter-schemas"
import { validateSolidRivetProps } from "./validate"

const shape = {
  spec: z.enum(["custom", "din660"]).default("custom"),
  shankDiameter: positive.default(3),
  shankLength: positive.default(10),
  headStyle: z.enum(["round", "flat", "countersunk", "pan"]).default("round"),
  headOuterDiameter: positive.default(5.5),
  headHeight: positive.default(2.2),
  tailStyle: z.enum(["flat", "chamfered"]).default("flat"),
  installedState: z.enum(["unset", "peened"]).default("unset"),
}

export const solidRivetModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validateSolidRivetProps)

export const solidRivetModelDefinitionSchema = z
  .object({ fn: z.literal("solidrivet"), ...shape })
  .strict()
  .superRefine(validateSolidRivetProps)

export type SolidRivetModelPropsInput = z.input<
  typeof solidRivetModelPropsSchema
>
export type SolidRivetModelProps = z.output<typeof solidRivetModelPropsSchema>
export type SolidRivetModelDefinition = z.output<
  typeof solidRivetModelDefinitionSchema
>
