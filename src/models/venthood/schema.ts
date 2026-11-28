import { z } from "zod"
import { positiveGearLengthSchema as positive } from "../../gear-parameter-schemas"
import { validateVentHoodProps } from "./validate"

const shape = {
  faceWidth: positive.default(200),
  faceHeight: positive.default(200),
  hoodDepth: positive.default(100),
  wallThickness: positive.default(1),
  neckOuterDiameter: positive.default(150),
  neckLength: positive.default(40),
  roofAngle: z.number().gt(0).max(80).default(45),
  mounts: z.number().int().min(2).max(8).default(4),
  holeDiameter: positive.default(6.6),
  pitchX: positive.default(180),
  pitchY: positive.default(180),
}

export const ventHoodModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validateVentHoodProps)

export const ventHoodModelDefinitionSchema = z
  .object({ fn: z.literal("venthood"), ...shape })
  .strict()
  .superRefine(validateVentHoodProps)

export type VentHoodModelPropsInput = z.input<typeof ventHoodModelPropsSchema>
export type VentHoodModelProps = z.output<typeof ventHoodModelPropsSchema>
export type VentHoodModelDefinition = z.output<
  typeof ventHoodModelDefinitionSchema
>
