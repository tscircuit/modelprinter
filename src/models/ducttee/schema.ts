import { z } from "zod"
import { positiveGearLengthSchema as positive } from "../../gear-parameter-schemas"
import { validateDuctTeeProps } from "./validate"

const shape = {
  mainOuterDiameter: positive.default(150),
  branchOuterDiameter: positive.default(100),
  mainLength: positive.default(300),
  branchLength: positive.default(100),
  branchPosition: positive.default(150),
  wallThickness: positive.default(0.8),
  branchAngle: z.number().gt(0).max(120).default(90),
  crimpLength: positive.default(25),
}

export const ductTeeModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validateDuctTeeProps)

export const ductTeeModelDefinitionSchema = z
  .object({ fn: z.literal("ducttee"), ...shape })
  .strict()
  .superRefine(validateDuctTeeProps)

export type DuctTeeModelPropsInput = z.input<typeof ductTeeModelPropsSchema>
export type DuctTeeModelProps = z.output<typeof ductTeeModelPropsSchema>
export type DuctTeeModelDefinition = z.output<
  typeof ductTeeModelDefinitionSchema
>
