import { z } from "zod"
import { positiveGearLengthSchema as positive } from "../../gear-parameter-schemas"
import { validateTapChuckProps } from "./validate"

const shape = {
  shankDiameter: positive.default(20),
  shankLength: positive.default(35),
  bodyDiameter: positive.default(40),
  overallLength: positive.default(100),
  axialFloat: positive.default(10),
  socketBore: positive.default(12),
  socketDepth: positive.default(25),
  driveKeyWidth: positive.default(4),
  driveKeyDepth: positive.default(2),
  collarDiameter: positive.default(45),
  collarHeight: positive.default(10),
}

export const tapChuckModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validateTapChuckProps)

export const tapChuckModelDefinitionSchema = z
  .object({ fn: z.literal("tapchuck"), ...shape })
  .strict()
  .superRefine(validateTapChuckProps)

export type TapChuckModelPropsInput = z.input<typeof tapChuckModelPropsSchema>
export type TapChuckModelProps = z.output<typeof tapChuckModelPropsSchema>
export type TapChuckModelDefinition = z.output<
  typeof tapChuckModelDefinitionSchema
>
