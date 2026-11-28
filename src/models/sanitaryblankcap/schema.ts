import { z } from "zod"
import { positiveGearLengthSchema as positive } from "../../gear-parameter-schemas"
import { validateSanitaryBlankCapProps } from "./validate"

const shape = {
  flangeOuterDiameter: positive.default(50.5),
  plateThickness: positive.default(3),
  rimAngle: z.number().gt(0).max(60).default(20),
  gasketSeatDiameter: positive.default(43.5),
  beveledPlate: z.boolean().default(true),
}

export const sanitaryBlankCapModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validateSanitaryBlankCapProps)

export const sanitaryBlankCapModelDefinitionSchema = z
  .object({ fn: z.literal("sanitaryblankcap"), ...shape })
  .strict()
  .superRefine(validateSanitaryBlankCapProps)

export type SanitaryBlankCapModelPropsInput = z.input<
  typeof sanitaryBlankCapModelPropsSchema
>
export type SanitaryBlankCapModelProps = z.output<
  typeof sanitaryBlankCapModelPropsSchema
>
export type SanitaryBlankCapModelDefinition = z.output<
  typeof sanitaryBlankCapModelDefinitionSchema
>
