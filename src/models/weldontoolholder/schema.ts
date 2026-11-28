import { z } from "zod"
import { positiveGearLengthSchema as positive } from "../../gear-parameter-schemas"
import { validateWeldonToolholderProps } from "./validate"

const shape = {
  shankDiameter: positive.default(20),
  shankLength: positive.default(35),
  bodyDiameter: positive.default(35),
  length: positive.default(90),
  boreDiameter: positive.default(12),
  boreDepth: positive.default(40),
  sideHoles: z.number().int().min(1).max(4).default(1),
  sideThreadDiameter: positive.default(6),
  sideHoleZ: positive.default(25),
}

export const weldonToolholderModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validateWeldonToolholderProps)

export const weldonToolholderModelDefinitionSchema = z
  .object({ fn: z.literal("weldontoolholder"), ...shape })
  .strict()
  .superRefine(validateWeldonToolholderProps)

export type WeldonToolholderModelPropsInput = z.input<
  typeof weldonToolholderModelPropsSchema
>
export type WeldonToolholderModelProps = z.output<
  typeof weldonToolholderModelPropsSchema
>
export type WeldonToolholderModelDefinition = z.output<
  typeof weldonToolholderModelDefinitionSchema
>
