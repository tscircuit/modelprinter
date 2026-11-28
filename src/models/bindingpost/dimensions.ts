import {
  type BindingPostModelPropsInput,
  bindingPostModelPropsSchema,
} from "./schema"

export function getBindingPostDimensions(
  input: BindingPostModelPropsInput = {},
) {
  const p = bindingPostModelPropsSchema.parse(input)
  return {
    ...p,
    crossHoleSideWall: (p.shaftDiameter - p.crossWireHole) / 2,
  }
}
