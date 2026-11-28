import { z } from "zod"
import { positiveGearLengthSchema as positive } from "../../gear-parameter-schemas"
import { validateBarStockDividerProps } from "./validate"

const shape = {
  railLength: positive.default(600),
  loopHeight: positive.default(300),
  loopWidth: positive.default(80),
  loops: z.number().int().min(1).max(20).default(6),
  loopPitch: positive.default(100),
  wireDiameter: positive.default(8),
  hookDepth: positive.default(20),
  hookThroat: positive.default(3),
  hookWidth: positive.default(20),
}

export const barStockDividerModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validateBarStockDividerProps)

export const barStockDividerModelDefinitionSchema = z
  .object({ fn: z.literal("barstockdivider"), ...shape })
  .strict()
  .superRefine(validateBarStockDividerProps)

export type BarStockDividerModelPropsInput = z.input<
  typeof barStockDividerModelPropsSchema
>
export type BarStockDividerModelProps = z.output<
  typeof barStockDividerModelPropsSchema
>
export type BarStockDividerModelDefinition = z.output<
  typeof barStockDividerModelDefinitionSchema
>
