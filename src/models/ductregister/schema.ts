import { z } from "zod"
import { positiveGearLengthSchema as positive } from "../../gear-parameter-schemas"
import { validateDuctRegisterProps } from "./validate"

const shape = {
  faceWidth: positive.default(250),
  faceHeight: positive.default(150),
  neckWidth: positive.default(220),
  neckHeight: positive.default(120),
  depth: positive.default(40),
  frameThickness: positive.default(2),
  blades: z.number().int().min(2).max(40).default(8),
  bladeWidth: positive.default(20),
  bladeThickness: positive.default(1),
  bladePitch: positive.default(15),
  bladeAngle: z.number().gt(0).max(85).default(45),
  mounts: z.number().int().min(2).max(12).default(4),
  holeDiameter: positive.default(5.5),
  pitchX: positive.default(235),
  pitchY: positive.default(135),
}

export const ductRegisterModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validateDuctRegisterProps)

export const ductRegisterModelDefinitionSchema = z
  .object({ fn: z.literal("ductregister"), ...shape })
  .strict()
  .superRefine(validateDuctRegisterProps)

export type DuctRegisterModelPropsInput = z.input<
  typeof ductRegisterModelPropsSchema
>
export type DuctRegisterModelProps = z.output<
  typeof ductRegisterModelPropsSchema
>
export type DuctRegisterModelDefinition = z.output<
  typeof ductRegisterModelDefinitionSchema
>
