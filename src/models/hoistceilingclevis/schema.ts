import { z } from "zod"
import { positiveGearLengthSchema as positive } from "../../gear-parameter-schemas"
import { validateHoistCeilingClevisProps } from "./validate"

const shape = {
  flangeWidth: positive.default(120),
  flangeDepth: positive.default(100),
  flangeThickness: positive.default(12),
  overallDropHeight: positive.default(80),
  clevisJawGap: positive.default(35),
  cheekThickness: positive.default(12),
  clevisPinDiameter: positive.default(20),
  pinDropZ: positive.default(55),
  holes: z.number().int().min(2).max(8).default(4),
  mountHoleDiameter: positive.default(11),
  holePitchX: positive.default(90),
  holePitchY: positive.default(70),
}

export const hoistCeilingClevisModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validateHoistCeilingClevisProps)

export const hoistCeilingClevisModelDefinitionSchema = z
  .object({ fn: z.literal("hoistceilingclevis"), ...shape })
  .strict()
  .superRefine(validateHoistCeilingClevisProps)

export type HoistCeilingClevisModelPropsInput = z.input<
  typeof hoistCeilingClevisModelPropsSchema
>
export type HoistCeilingClevisModelProps = z.output<
  typeof hoistCeilingClevisModelPropsSchema
>
export type HoistCeilingClevisModelDefinition = z.output<
  typeof hoistCeilingClevisModelDefinitionSchema
>
