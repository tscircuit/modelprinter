import { z } from "zod"
import { positiveGearLengthSchema as positive } from "../../gear-parameter-schemas"
import { validateSpreaderBarProps } from "./validate"

const shape = {
  span: positive.default(1500),
  outerDiameter: positive.default(80),
  wallThickness: positive.default(6),
  endPlateThickness: positive.default(15),
  upperHoleDiameter: positive.default(30),
  lowerHoleDiameter: positive.default(30),
  lugWidth: positive.default(60),
  lugHeight: positive.default(100),
  holePitch: positive.default(60),
}

export const spreaderBarModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validateSpreaderBarProps)

export const spreaderBarModelDefinitionSchema = z
  .object({ fn: z.literal("spreaderbar"), ...shape })
  .strict()
  .superRefine(validateSpreaderBarProps)

export type SpreaderBarModelPropsInput = z.input<
  typeof spreaderBarModelPropsSchema
>
export type SpreaderBarModelProps = z.output<typeof spreaderBarModelPropsSchema>
export type SpreaderBarModelDefinition = z.output<
  typeof spreaderBarModelDefinitionSchema
>
