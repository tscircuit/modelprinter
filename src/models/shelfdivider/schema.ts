import { z } from "zod"
import { positiveGearLengthSchema as positive } from "../../gear-parameter-schemas"
import { validateShelfDividerProps } from "./validate"

const shape = {
  height: positive.default(250),
  depth: positive.default(450),
  wireDiameter: positive.default(5),
  crossbars: z.number().int().min(1).max(12).default(3),
  crossbarPitch: positive.default(100),
  hooks: z.number().int().min(2).max(6).default(2),
  hookGap: positive.default(400),
  hookInnerDiameter: positive.default(6),
  hookReturnLength: positive.default(20),
}

export const shelfDividerModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validateShelfDividerProps)

export const shelfDividerModelDefinitionSchema = z
  .object({ fn: z.literal("shelfdivider"), ...shape })
  .strict()
  .superRefine(validateShelfDividerProps)

export type ShelfDividerModelPropsInput = z.input<
  typeof shelfDividerModelPropsSchema
>
export type ShelfDividerModelProps = z.output<
  typeof shelfDividerModelPropsSchema
>
export type ShelfDividerModelDefinition = z.output<
  typeof shelfDividerModelDefinitionSchema
>
