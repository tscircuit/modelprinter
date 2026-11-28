import { z } from "zod"
import { positiveGearLengthSchema as positive } from "../../gear-parameter-schemas"
import { validateDuctHangerProps } from "./validate"

const shape = {
  ductOuterDiameter: positive.default(150),
  bandWidth: positive.default(25),
  bandThickness: positive.default(1),
  dropLength: positive.default(100),
  tabWidth: positive.default(25),
  tabThickness: positive.default(2),
  holeDiameter: positive.default(8.5),
  wrapAngle: z.number().gt(0).max(270).default(180),
}

export const ductHangerModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validateDuctHangerProps)

export const ductHangerModelDefinitionSchema = z
  .object({ fn: z.literal("ducthanger"), ...shape })
  .strict()
  .superRefine(validateDuctHangerProps)

export type DuctHangerModelPropsInput = z.input<
  typeof ductHangerModelPropsSchema
>
export type DuctHangerModelProps = z.output<typeof ductHangerModelPropsSchema>
export type DuctHangerModelDefinition = z.output<
  typeof ductHangerModelDefinitionSchema
>
