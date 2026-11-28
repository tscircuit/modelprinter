import { z } from "zod"
import { positiveGearLengthSchema as positive } from "../../gear-parameter-schemas"
import { validateRackWireDeckProps } from "./validate"

const shape = {
  width: positive.default(1200),
  depth: positive.default(900),
  wireDiameter: positive.default(4),
  pitchX: positive.default(50),
  pitchY: positive.default(50),
  waterfallDrop: positive.default(50),
  channels: z.number().int().min(2).max(8).default(3),
  channelWidth: positive.default(40),
  channelHeight: positive.default(20),
  channelThickness: positive.default(2),
  channelPitch: positive.default(400),
}

export const rackWireDeckModelPropsSchema = z
  .object(shape)
  .strict()
  .superRefine(validateRackWireDeckProps)

export const rackWireDeckModelDefinitionSchema = z
  .object({ fn: z.literal("rackwiredeck"), ...shape })
  .strict()
  .superRefine(validateRackWireDeckProps)

export type RackWireDeckModelPropsInput = z.input<
  typeof rackWireDeckModelPropsSchema
>
export type RackWireDeckModelProps = z.output<
  typeof rackWireDeckModelPropsSchema
>
export type RackWireDeckModelDefinition = z.output<
  typeof rackWireDeckModelDefinitionSchema
>
