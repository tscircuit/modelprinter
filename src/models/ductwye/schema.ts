import { z } from "zod"
import { positiveGearLengthSchema as positive } from "../../gear-parameter-schemas"
import { validateDuctWyeProps } from "./validate"

const shape = {
  mainOuterDiameter: positive.default(150),
  branchOuterDiameter: positive.default(100),
  mainLength: positive.default(300),
  branchLength: positive.default(150),
  branchPosition: positive.default(150),
  wallThickness: positive.default(0.8),
  branchAngle: z.number().gt(0).max(75).default(45),
  crimpLength: positive.default(25),
}

export const ductWyeModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validateDuctWyeProps)

export const ductWyeModelDefinitionSchema = z
  .object({ fn: z.literal("ductwye"), ...shape })
  .strict()
  .superRefine(validateDuctWyeProps)

export type DuctWyeModelPropsInput = z.input<typeof ductWyeModelPropsSchema>
export type DuctWyeModelProps = z.output<typeof ductWyeModelPropsSchema>
export type DuctWyeModelDefinition = z.output<
  typeof ductWyeModelDefinitionSchema
>
