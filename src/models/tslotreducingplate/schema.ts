import { z } from "zod"
import { positiveGearLengthSchema as positive } from "../../gear-parameter-schemas"
import { validateTSlotReducingPlateProps } from "./validate"

const shape = {
  width: positive.default(60),
  height: positive.default(40),
  thickness: positive.default(5),
  stepDepth: positive.default(3),
  smallHolePitch: positive.default(20),
  largeHolePitch: positive.default(40),
  holeDiameter: positive.default(5),
}

export const tSlotReducingPlateModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validateTSlotReducingPlateProps)

export const tSlotReducingPlateModelDefinitionSchema = z
  .object({ fn: z.literal("tslotreducingplate"), ...shape })
  .strict()
  .superRefine(validateTSlotReducingPlateProps)

export type TSlotReducingPlateModelPropsInput = z.input<
  typeof tSlotReducingPlateModelPropsSchema
>
export type TSlotReducingPlateModelProps = z.output<
  typeof tSlotReducingPlateModelPropsSchema
>
export type TSlotReducingPlateModelDefinition = z.output<
  typeof tSlotReducingPlateModelDefinitionSchema
>
