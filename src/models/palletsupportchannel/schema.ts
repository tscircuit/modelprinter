import { z } from "zod"
import { positiveGearLengthSchema as positive } from "../../gear-parameter-schemas"
import { validatePalletSupportChannelProps } from "./validate"

const shape = {
  length: positive.default(900),
  width: positive.default(80),
  height: positive.default(40),
  thickness: positive.default(3),
  saddleWidth: positive.default(50),
  saddleDepth: positive.default(20),
  saddleLength: positive.default(60),
  holes: z.number().int().min(2).max(8).default(2),
  holeDiameter: positive.default(9),
  endHoleOffset: positive.default(25),
}

export const palletSupportChannelModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validatePalletSupportChannelProps)

export const palletSupportChannelModelDefinitionSchema = z
  .object({ fn: z.literal("palletsupportchannel"), ...shape })
  .strict()
  .superRefine(validatePalletSupportChannelProps)

export type PalletSupportChannelModelPropsInput = z.input<
  typeof palletSupportChannelModelPropsSchema
>
export type PalletSupportChannelModelProps = z.output<
  typeof palletSupportChannelModelPropsSchema
>
export type PalletSupportChannelModelDefinition = z.output<
  typeof palletSupportChannelModelDefinitionSchema
>
