import { z } from "zod"
import { positiveGearLengthSchema as positive } from "../../gear-parameter-schemas"
import { validateAnchorPlateProps } from "./validate"

const shape = {
  plateWidth: positive.default(80),
  plateLength: positive.default(80),
  plateThickness: positive.default(5),
  studs: z.number().int().min(2).max(9).default(4),
  studDiameter: positive.default(10),
  studLength: positive.default(75),
  studPitch: positive.default(50),
  studHeadDiameter: positive.default(18),
  studHeadHeight: positive.default(5),
  squareLayout: z.boolean().default(true),
}

export const anchorPlateModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validateAnchorPlateProps)

export const anchorPlateModelDefinitionSchema = z
  .object({ fn: z.literal("anchorplate"), ...shape })
  .strict()
  .superRefine(validateAnchorPlateProps)

export type AnchorPlateModelPropsInput = z.input<
  typeof anchorPlateModelPropsSchema
>
export type AnchorPlateModelProps = z.output<typeof anchorPlateModelPropsSchema>
export type AnchorPlateModelDefinition = z.output<
  typeof anchorPlateModelDefinitionSchema
>
