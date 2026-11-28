import { z } from "zod"
import { positiveGearLengthSchema as positive } from "../../gear-parameter-schemas"
import { validateViseQuickChangeReceiverProps } from "./validate"

const shape = {
  length: positive.default(160),
  width: positive.default(100),
  height: positive.default(30),
  dovetailHeadWidth: positive.default(60),
  dovetailNeckWidth: positive.default(46.144),
  dovetailDepth: positive.default(12),
  dovetailAngle: z.number().gt(0).max(85).default(60),
  lockWedgeAngle: z.number().gt(0).max(45).default(12),
  lockThreadDiameter: positive.default(8),
  mounts: z.number().int().min(2).max(8).default(4),
  holeDiameter: positive.default(9),
  pitchX: positive.default(130),
  pitchY: positive.default(70),
}

export const viseQuickChangeReceiverModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validateViseQuickChangeReceiverProps)

export const viseQuickChangeReceiverModelDefinitionSchema = z
  .object({ fn: z.literal("visequickchangereceiver"), ...shape })
  .strict()
  .superRefine(validateViseQuickChangeReceiverProps)

export type ViseQuickChangeReceiverModelPropsInput = z.input<
  typeof viseQuickChangeReceiverModelPropsSchema
>
export type ViseQuickChangeReceiverModelProps = z.output<
  typeof viseQuickChangeReceiverModelPropsSchema
>
export type ViseQuickChangeReceiverModelDefinition = z.output<
  typeof viseQuickChangeReceiverModelDefinitionSchema
>
