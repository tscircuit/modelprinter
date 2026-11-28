import { z } from "zod"
import { positiveGearLengthSchema as positive } from "../../gear-parameter-schemas"
import { validateFlangeHydraulicAdapterProps } from "./validate"

const shape = {
  boreDiameter: positive.default(12),
  overallLength: positive.default(40),
  mountHoles: z.number().int().min(2).max(8).default(4),
  flangeWidth: positive.default(45),
  flangeHeight: positive.default(35),
  flangeThickness: positive.default(8),
  holePitchX: positive.default(30),
  holePitchY: positive.default(20),
  mountHoleDiameter: positive.default(5),
  flatFace: z.boolean().default(true),
}

export const flangeHydraulicAdapterModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validateFlangeHydraulicAdapterProps)

export const flangeHydraulicAdapterModelDefinitionSchema = z
  .object({ fn: z.literal("flangehydraulicadapter"), ...shape })
  .strict()
  .superRefine(validateFlangeHydraulicAdapterProps)

export type FlangeHydraulicAdapterModelPropsInput = z.input<
  typeof flangeHydraulicAdapterModelPropsSchema
>
export type FlangeHydraulicAdapterModelProps = z.output<
  typeof flangeHydraulicAdapterModelPropsSchema
>
export type FlangeHydraulicAdapterModelDefinition = z.output<
  typeof flangeHydraulicAdapterModelDefinitionSchema
>
