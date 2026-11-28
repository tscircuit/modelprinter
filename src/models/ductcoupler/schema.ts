import { z } from "zod"
import { positiveGearLengthSchema as positive } from "../../gear-parameter-schemas"
import { validateDuctCouplerProps } from "./validate"

const shape = {
  outerDiameter: positive.default(148),
  length: positive.default(100),
  wallThickness: positive.default(1),
  stopBeadDepth: positive.default(2),
  stopBeadWidth: positive.default(5),
  stopBeadZ: positive.default(50),
}

export const ductCouplerModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validateDuctCouplerProps)

export const ductCouplerModelDefinitionSchema = z
  .object({ fn: z.literal("ductcoupler"), ...shape })
  .strict()
  .superRefine(validateDuctCouplerProps)

export type DuctCouplerModelPropsInput = z.input<
  typeof ductCouplerModelPropsSchema
>
export type DuctCouplerModelProps = z.output<typeof ductCouplerModelPropsSchema>
export type DuctCouplerModelDefinition = z.output<
  typeof ductCouplerModelDefinitionSchema
>
