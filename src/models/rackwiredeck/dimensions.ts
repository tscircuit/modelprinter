import {
  type RackWireDeckModelPropsInput,
  rackWireDeckModelPropsSchema,
} from "./schema"

export function getRackWireDeckDimensions(
  input: RackWireDeckModelPropsInput = {},
) {
  const p = rackWireDeckModelPropsSchema.parse(input)
  return {
    ...p,
    outerChannelSpan: (p.channels - 1) * p.channelPitch,
  }
}
