import {
  type RackCantileverArmModelPropsInput,
  rackCantileverArmModelPropsSchema,
} from "./schema"

export function getRackCantileverArmDimensions(
  input: RackCantileverArmModelPropsInput = {},
) {
  const p = rackCantileverArmModelPropsSchema.parse(input)
  return {
    ...p,
    taperDropHeight: p.rootHeight - p.tipHeight,
  }
}
