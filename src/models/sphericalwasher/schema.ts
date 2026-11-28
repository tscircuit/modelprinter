import { z } from "zod"
import { positiveGearLengthSchema as positive } from "../../gear-parameter-schemas"
import { validateSphericalWasherProps } from "./validate"

const shape = {
  innerDiameter: positive.default(8.4),
  outerDiameter: positive.default(20),
  pairHeight: positive.default(6),
  sphereRadius: positive.default(30),
  parts: z.number().int().min(2).max(2).default(2),
  splitHeight: positive.default(3),
  sphericalSeat: z.boolean().default(true),
}

export const sphericalWasherModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validateSphericalWasherProps)

export const sphericalWasherModelDefinitionSchema = z
  .object({ fn: z.literal("sphericalwasher"), ...shape })
  .strict()
  .superRefine(validateSphericalWasherProps)

export type SphericalWasherModelPropsInput = z.input<
  typeof sphericalWasherModelPropsSchema
>
export type SphericalWasherModelProps = z.output<
  typeof sphericalWasherModelPropsSchema
>
export type SphericalWasherModelDefinition = z.output<
  typeof sphericalWasherModelDefinitionSchema
>
