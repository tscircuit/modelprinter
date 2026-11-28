import { z } from "zod"
import { positiveGearLengthSchema as positive } from "../../gear-parameter-schemas"
import { validateDuctElbowProps } from "./validate"

const shape = {
  outerDiameter: positive.default(150),
  centerlineRadius: positive.default(150),
  bendAngle: z.number().gt(0).max(180).default(90),
  wallThickness: positive.default(0.8),
  segments: z.number().int().min(2).max(12).default(5),
  seamHeight: positive.default(3),
  seamWidth: positive.default(6),
  crimpLength: positive.default(25),
  crimpOuterDiameter: positive.default(148),
}

export const ductElbowModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validateDuctElbowProps)

export const ductElbowModelDefinitionSchema = z
  .object({ fn: z.literal("ductelbow"), ...shape })
  .strict()
  .superRefine(validateDuctElbowProps)

export type DuctElbowModelPropsInput = z.input<typeof ductElbowModelPropsSchema>
export type DuctElbowModelProps = z.output<typeof ductElbowModelPropsSchema>
export type DuctElbowModelDefinition = z.output<
  typeof ductElbowModelDefinitionSchema
>
