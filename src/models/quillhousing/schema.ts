import { z } from "zod"
import { positiveGearLengthSchema as positive } from "../../gear-parameter-schemas"
import { validateQuillHousingProps } from "./validate"

const shape = {
  boreDiameter: positive.default(50),
  outerDiameter: positive.default(66),
  length: positive.default(150),
  flangeOuterDiameter: positive.default(100),
  flangeThickness: positive.default(12),
  holes: z.number().int().min(2).max(12).default(4),
  holeDiameter: positive.default(9),
  boltCircleDiameter: positive.default(80),
  clockAngle: z.number().gt(0).max(360).default(45),
}

export const quillHousingModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validateQuillHousingProps)

export const quillHousingModelDefinitionSchema = z
  .object({ fn: z.literal("quillhousing"), ...shape })
  .strict()
  .superRefine(validateQuillHousingProps)

export type QuillHousingModelPropsInput = z.input<
  typeof quillHousingModelPropsSchema
>
export type QuillHousingModelProps = z.output<
  typeof quillHousingModelPropsSchema
>
export type QuillHousingModelDefinition = z.output<
  typeof quillHousingModelDefinitionSchema
>
