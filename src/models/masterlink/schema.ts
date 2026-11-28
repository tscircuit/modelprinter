import { z } from "zod"
import { positiveGearLengthSchema as positive } from "../../gear-parameter-schemas"
import { validateMasterLinkProps } from "./validate"

const shape = {
  outerLength: positive.default(120),
  outerWidth: positive.default(70),
  stockDiameter: positive.default(16),
  racetrack: z.boolean().default(true),
}

export const masterLinkModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validateMasterLinkProps)

export const masterLinkModelDefinitionSchema = z
  .object({ fn: z.literal("masterlink"), ...shape })
  .strict()
  .superRefine(validateMasterLinkProps)

export type MasterLinkModelPropsInput = z.input<
  typeof masterLinkModelPropsSchema
>
export type MasterLinkModelProps = z.output<typeof masterLinkModelPropsSchema>
export type MasterLinkModelDefinition = z.output<
  typeof masterLinkModelDefinitionSchema
>
