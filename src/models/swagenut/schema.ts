import { z } from "zod"
import { positiveGearLengthSchema as positive } from "../../gear-parameter-schemas"
import { validateSwageNutProps } from "./validate"

const shape = {
  threadDiameter: positive.default(4),
  bodyOuterDiameter: positive.default(7),
  bodyHeight: positive.default(3),
  neckOuterDiameter: positive.default(5),
  neckLength: positive.default(2),
  neckInnerDiameter: positive.default(4.3),
  flangeOuterDiameter: positive.default(8),
  flangeHeight: positive.default(1),
  unset: z.boolean().default(true),
}

export const swageNutModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validateSwageNutProps)

export const swageNutModelDefinitionSchema = z
  .object({ fn: z.literal("swagenut"), ...shape })
  .strict()
  .superRefine(validateSwageNutProps)

export type SwageNutModelPropsInput = z.input<typeof swageNutModelPropsSchema>
export type SwageNutModelProps = z.output<typeof swageNutModelPropsSchema>
export type SwageNutModelDefinition = z.output<
  typeof swageNutModelDefinitionSchema
>
