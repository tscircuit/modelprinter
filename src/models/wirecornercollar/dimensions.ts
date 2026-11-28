import {
  type WireCornerCollarModelPropsInput,
  wireCornerCollarModelPropsSchema,
} from "./schema"

export function getWireCornerCollarDimensions(
  input: WireCornerCollarModelPropsInput = {},
) {
  const p = wireCornerCollarModelPropsSchema.parse(input)
  return {
    ...p,
    bottomOuterDiameter: p.bottomInnerDiameter + 2 * p.wallThickness,
  }
}
