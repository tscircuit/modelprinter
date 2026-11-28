import { z } from "zod"
import { positiveGearLengthSchema as positive } from "../../gear-parameter-schemas"
import { validateCartridgeMountProps } from "./validate"

const shape = {
  cartridgeSeatDiameter: positive.default(50),
  overallLength: positive.default(220),
  rails: z.number().int().min(2).max(4).default(2),
  railWidth: positive.default(15),
  railHeight: positive.default(15),
  railPitch: positive.default(40),
  frontPlateThickness: positive.default(8),
  frontNozzleBore: positive.default(15),
  mounts: z.number().int().min(2).max(8).default(4),
  mountHoleDiameter: positive.default(6.6),
  mountPitchX: positive.default(180),
  mountPitchY: positive.default(60),
}

export const cartridgeMountModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validateCartridgeMountProps)

export const cartridgeMountModelDefinitionSchema = z
  .object({ fn: z.literal("cartridgemount"), ...shape })
  .strict()
  .superRefine(validateCartridgeMountProps)

export type CartridgeMountModelPropsInput = z.input<
  typeof cartridgeMountModelPropsSchema
>
export type CartridgeMountModelProps = z.output<
  typeof cartridgeMountModelPropsSchema
>
export type CartridgeMountModelDefinition = z.output<
  typeof cartridgeMountModelDefinitionSchema
>
