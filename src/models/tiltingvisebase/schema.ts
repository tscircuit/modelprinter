import { z } from "zod"
import { positiveGearLengthSchema as positive } from "../../gear-parameter-schemas"
import { validateTiltingViseBaseProps } from "./validate"

const shape = {
  width: positive.default(160),
  length: positive.default(180),
  height: positive.default(100),
  baseThickness: positive.default(12),
  rockerRadius: positive.default(80),
  rockerThickness: positive.default(10),
  sideGap: positive.default(120),
  arcSlotWidth: positive.default(10),
  arcSlotRadius: positive.default(70),
  arcSweepAngle: z.number().gt(0).max(180).default(90),
  mounts: z.number().int().min(2).max(8).default(4),
  holeDiameter: positive.default(9),
  pitchX: positive.default(150),
  pitchY: positive.default(130),
}

export const tiltingViseBaseModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validateTiltingViseBaseProps)

export const tiltingViseBaseModelDefinitionSchema = z
  .object({ fn: z.literal("tiltingvisebase"), ...shape })
  .strict()
  .superRefine(validateTiltingViseBaseProps)

export type TiltingViseBaseModelPropsInput = z.input<
  typeof tiltingViseBaseModelPropsSchema
>
export type TiltingViseBaseModelProps = z.output<
  typeof tiltingViseBaseModelPropsSchema
>
export type TiltingViseBaseModelDefinition = z.output<
  typeof tiltingViseBaseModelDefinitionSchema
>
