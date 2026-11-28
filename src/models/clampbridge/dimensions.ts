import {
  type ClampBridgeModelPropsInput,
  clampBridgeModelPropsSchema,
} from "./schema"

export function getClampBridgeDimensions(
  input: ClampBridgeModelPropsInput = {},
) {
  const p = clampBridgeModelPropsSchema.parse(input)
  return {
    ...p,
    archClearanceSpan: p.span - 2 * p.footLength,
  }
}
