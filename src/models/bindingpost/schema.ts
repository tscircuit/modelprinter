import { z } from "zod"
import { positiveGearLengthSchema as positive } from "../../gear-parameter-schemas"
import { validateBindingPostProps } from "./validate"

const shape = {
  capOuterDiameter: positive.default(12),
  abovePanelHeight: positive.default(25),
  shaftDiameter: positive.default(4),
  crossWireHole: positive.default(2),
  panelStudDiameter: positive.default(4),
  insulatorDiameter: positive.default(10),
  panelMount: z.boolean().default(true),
  knurledCap: z.boolean().default(true),
}

export const bindingPostModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validateBindingPostProps)

export const bindingPostModelDefinitionSchema = z
  .object({ fn: z.literal("bindingpost"), ...shape })
  .strict()
  .superRefine(validateBindingPostProps)

export type BindingPostModelPropsInput = z.input<
  typeof bindingPostModelPropsSchema
>
export type BindingPostModelProps = z.output<typeof bindingPostModelPropsSchema>
export type BindingPostModelDefinition = z.output<
  typeof bindingPostModelDefinitionSchema
>
