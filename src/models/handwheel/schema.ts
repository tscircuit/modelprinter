import { z } from "zod"
import { positiveGearLengthSchema as positive } from "../../gear-parameter-schemas"
import { validateHandwheelProps } from "./validate"

const shape = {
  outerDiameter: positive.default(100),
  boreDiameter: positive.default(12),
  spokes: z.number().int().min(2).max(8).default(3),
  handleGripDiameter: positive.default(20),
  hubMountStyle: z.enum(["keyway", "plain", "squarebore"]).default("keyway"),
  keywayWidth: positive.default(4),
  handleRadialOffset: positive.default(35),
  handleAttachment: z
    .enum(["threaded", "foldable", "fixed"])
    .default("threaded"),
}

export const handwheelModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validateHandwheelProps)

export const handwheelModelDefinitionSchema = z
  .object({ fn: z.literal("handwheel"), ...shape })
  .strict()
  .superRefine(validateHandwheelProps)

export type HandwheelModelPropsInput = z.input<typeof handwheelModelPropsSchema>
export type HandwheelModelProps = z.output<typeof handwheelModelPropsSchema>
export type HandwheelModelDefinition = z.output<
  typeof handwheelModelDefinitionSchema
>
