import { z } from "zod"
import { positiveGearLengthSchema as positive } from "../../gear-parameter-schemas"
import { validateFaceplateArborProps } from "./validate"

const shape = {
  shankDiameter: positive.default(12),
  shankLength: positive.default(72),
  plateDiameter: positive.default(60),
  plateThickness: positive.default(8),
  holes: z.number().int().min(2).max(12).default(4),
  holeDiameter: positive.default(6.6),
  boltCircleDiameter: positive.default(40),
  clockAngle: z.number().min(0).max(360).default(45),
}

export const faceplateArborModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validateFaceplateArborProps)

export const faceplateArborModelDefinitionSchema = z
  .object({ fn: z.literal("faceplatearbor"), ...shape })
  .strict()
  .superRefine(validateFaceplateArborProps)

export type FaceplateArborModelPropsInput = z.input<
  typeof faceplateArborModelPropsSchema
>
export type FaceplateArborModelProps = z.output<
  typeof faceplateArborModelPropsSchema
>
export type FaceplateArborModelDefinition = z.output<
  typeof faceplateArborModelDefinitionSchema
>
