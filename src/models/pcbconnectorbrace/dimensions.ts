import {
  type PcbConnectorBraceModelPropsInput,
  pcbConnectorBraceModelPropsSchema,
} from "./schema"

export function getPcbConnectorBraceDimensions(
  input: PcbConnectorBraceModelPropsInput = {},
) {
  const p = pcbConnectorBraceModelPropsSchema.parse(input)
  return {
    ...p,
    sideWingMargin: (p.width - p.saddleDiameter) / 2,
  }
}
