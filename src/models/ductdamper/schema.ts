import { z } from "zod"
import { positiveGearLengthSchema as positive } from "../../gear-parameter-schemas"
import { validateDuctDamperProps } from "./validate"

const shape = {
  outerDiameter: positive.default(150),
  length: positive.default(100),
  wallThickness: positive.default(0.8),
  bladeDiameter: positive.default(147),
  bladeThickness: positive.default(1),
  shaftDiameter: positive.default(6),
  shaftZ: positive.default(50),
  handleLength: positive.default(50),
  handleWidth: positive.default(15),
  openAngle: z.number().min(0).max(90).default(0),
}

export const ductDamperModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validateDuctDamperProps)

export const ductDamperModelDefinitionSchema = z
  .object({ fn: z.literal("ductdamper"), ...shape })
  .strict()
  .superRefine(validateDuctDamperProps)

export type DuctDamperModelPropsInput = z.input<
  typeof ductDamperModelPropsSchema
>
export type DuctDamperModelProps = z.output<typeof ductDamperModelPropsSchema>
export type DuctDamperModelDefinition = z.output<
  typeof ductDamperModelDefinitionSchema
>
