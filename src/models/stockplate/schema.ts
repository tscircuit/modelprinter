import { z } from "zod"
import {
  nonnegativeGearLengthSchema as nonneg,
  positiveGearLengthSchema as positive,
} from "../../gear-parameter-schemas"
import { validateStockPlateProps } from "./validate"

const shape = {
  length: positive.default(100),
  width: positive.default(80),
  thickness: positive.default(12),
  edgeRadius: nonneg.default(0),
}

export const stockPlateModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validateStockPlateProps)

export const stockPlateModelDefinitionSchema = z
  .object({ fn: z.literal("stockplate"), ...shape })
  .strict()
  .superRefine(validateStockPlateProps)

export type StockPlateModelPropsInput = z.input<
  typeof stockPlateModelPropsSchema
>
export type StockPlateModelProps = z.output<typeof stockPlateModelPropsSchema>
export type StockPlateModelDefinition = z.output<
  typeof stockPlateModelDefinitionSchema
>
