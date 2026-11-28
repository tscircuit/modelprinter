import { z } from "zod"
import { positiveGearLengthSchema as positive } from "../../gear-parameter-schemas"
import { validateCableFlagProps } from "./validate"

const shape = {
  flagWidth: positive.default(25),
  flagHeight: positive.default(15),
  thickness: positive.default(1),
  clipInnerDiameter: positive.default(6),
  clipArcAngle: z.number().gt(0).max(330).default(240),
  neckOffset: positive.default(4),
}

export const cableFlagModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validateCableFlagProps)

export const cableFlagModelDefinitionSchema = z
  .object({ fn: z.literal("cableflag"), ...shape })
  .strict()
  .superRefine(validateCableFlagProps)

export type CableFlagModelPropsInput = z.input<typeof cableFlagModelPropsSchema>
export type CableFlagModelProps = z.output<typeof cableFlagModelPropsSchema>
export type CableFlagModelDefinition = z.output<
  typeof cableFlagModelDefinitionSchema
>
