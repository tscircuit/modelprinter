import { z } from "zod"
import { positiveGearLengthSchema as positive } from "../../gear-parameter-schemas"
import { validatePalletReceiverProps } from "./validate"

const shape = {
  length: positive.default(200),
  width: positive.default(150),
  height: positive.default(40),
  rails: z.number().int().min(2).max(4).default(2),
  railWidth: positive.default(20),
  railHeight: positive.default(10),
  railPitch: positive.default(100),
  keySlotWidth: positive.default(10.1),
  keySlotDepth: positive.default(5.1),
  sockets: z.number().int().min(2).max(8).default(4),
  socketDiameter: positive.default(20),
  socketDepth: positive.default(15),
  pitchX: positive.default(150),
  pitchY: positive.default(100),
  mounts: z.number().int().min(2).max(8).default(4),
  holeDiameter: positive.default(9),
  mountPitchX: positive.default(180),
  mountPitchY: positive.default(130),
}

export const palletReceiverModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validatePalletReceiverProps)

export const palletReceiverModelDefinitionSchema = z
  .object({ fn: z.literal("palletreceiver"), ...shape })
  .strict()
  .superRefine(validatePalletReceiverProps)

export type PalletReceiverModelPropsInput = z.input<
  typeof palletReceiverModelPropsSchema
>
export type PalletReceiverModelProps = z.output<
  typeof palletReceiverModelPropsSchema
>
export type PalletReceiverModelDefinition = z.output<
  typeof palletReceiverModelDefinitionSchema
>
